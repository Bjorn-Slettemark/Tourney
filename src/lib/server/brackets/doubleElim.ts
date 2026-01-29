import db, { type Team, type Match } from '../db/index.js';

/**
 * Generate a double elimination bracket for a tournament
 * Includes winners bracket, losers bracket, and grand final
 */
export function generateDoubleElimBracket(tournamentId: number): Match[] {
	// Get teams for this tournament, ordered by seed
	const teams = db
		.prepare(
			`
		SELECT * FROM teams 
		WHERE tournament_id = ? 
		ORDER BY seed ASC, created_at ASC
	`
		)
		.all(tournamentId) as Team[];

	if (teams.length < 2) {
		throw new Error('Need at least 2 teams to generate a bracket');
	}

	// Calculate bracket size (next power of 2)
	const winnersRounds = Math.ceil(Math.log2(teams.length));
	const bracketSize = Math.pow(2, winnersRounds);

	// Generate seed positions
	const seedPositions = generateSeedPositions(bracketSize);

	// Place teams in bracket positions
	const bracketPositions: (Team | null)[] = new Array(bracketSize).fill(null);
	for (let i = 0; i < teams.length; i++) {
		const position = seedPositions[i];
		bracketPositions[position] = teams[i];
	}

	const insertStmt = db.prepare(`
		INSERT INTO matches (
			tournament_id, round, match_number, bracket_type,
			team1_id, team2_id, winner_id, score_team1, score_team2,
			result_type, station_id, scheduled_time, status,
			next_match_id, loser_next_match_id
		) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
	`);

	const insertedMatches: { id: number; round: number; bracketType: string; matchNumber: number }[] =
		[];
	let globalMatchNumber = 1;

	// === WINNERS BRACKET ===
	for (let round = 1; round <= winnersRounds; round++) {
		const matchesInRound = bracketSize / Math.pow(2, round);

		for (let i = 0; i < matchesInRound; i++) {
			let team1Id: number | null = null;
			let team2Id: number | null = null;
			let isBye = false;
			let byeWinnerId: number | null = null;

			if (round === 1) {
				const pos1 = i * 2;
				const pos2 = i * 2 + 1;
				team1Id = bracketPositions[pos1]?.id || null;
				team2Id = bracketPositions[pos2]?.id || null;
				isBye = !team1Id || !team2Id;
				byeWinnerId = team1Id || team2Id;
			}

			const result = insertStmt.run(
				tournamentId,
				round,
				globalMatchNumber++,
				'winners',
				team1Id,
				team2Id,
				isBye ? byeWinnerId : null,
				0,
				0,
				isBye ? 'bye' : 'pending',
				null,
				null,
				isBye ? 'completed' : team1Id && team2Id ? 'ready' : 'pending',
				null,
				null
			);

			insertedMatches.push({
				id: result.lastInsertRowid as number,
				round,
				bracketType: 'winners',
				matchNumber: globalMatchNumber - 1
			});
		}
	}

	// === LOSERS BRACKET ===
	// Losers bracket has roughly 2 * (winnersRounds - 1) rounds
	const losersRounds = 2 * (winnersRounds - 1);

	for (let round = 1; round <= losersRounds; round++) {
		// Calculate matches in this losers round
		// Odd rounds: losers from winners drop down
		// Even rounds: losers bracket internal
		const matchesInRound = Math.ceil(bracketSize / Math.pow(2, Math.ceil((round + 1) / 2) + 1));

		for (let i = 0; i < matchesInRound; i++) {
			const result = insertStmt.run(
				tournamentId,
				round,
				globalMatchNumber++,
				'losers',
				null,
				null,
				null,
				0,
				0,
				'pending',
				null,
				null,
				'pending',
				null,
				null
			);

			insertedMatches.push({
				id: result.lastInsertRowid as number,
				round,
				bracketType: 'losers',
				matchNumber: globalMatchNumber - 1
			});
		}
	}

	// === GRAND FINAL ===
	const grandFinalResult = insertStmt.run(
		tournamentId,
		1, // Grand final is its own "round"
		globalMatchNumber++,
		'grand_final',
		null,
		null,
		null,
		0,
		0,
		'pending',
		null,
		null,
		'pending',
		null,
		null
	);

	insertedMatches.push({
		id: grandFinalResult.lastInsertRowid as number,
		round: 1,
		bracketType: 'grand_final',
		matchNumber: globalMatchNumber - 1
	});

	// Link winners bracket matches
	const winnersMatches = insertedMatches.filter((m) => m.bracketType === 'winners');
	const losersMatches = insertedMatches.filter((m) => m.bracketType === 'losers');
	const grandFinal = insertedMatches.find((m) => m.bracketType === 'grand_final');

	// Link winners bracket to next winners matches and losers bracket
	let winnersIndex = 0;
	for (let round = 1; round < winnersRounds; round++) {
		const matchesInRound = bracketSize / Math.pow(2, round);

		for (let i = 0; i < matchesInRound; i++) {
			const currentMatch = winnersMatches[winnersIndex + i];
			const nextRoundStartIndex = winnersIndex + matchesInRound;
			const nextMatchIndex = nextRoundStartIndex + Math.floor(i / 2);
			const nextMatch = winnersMatches[nextMatchIndex];

			// Find corresponding losers match for dropped losers
			const loserMatchIndex = (round - 1) * 2; // Approximate
			const loserMatch = losersMatches[loserMatchIndex + Math.floor(i / 2)];

			db.prepare('UPDATE matches SET next_match_id = ?, loser_next_match_id = ? WHERE id = ?').run(
				nextMatch?.id || null,
				loserMatch?.id || null,
				currentMatch.id
			);
		}

		winnersIndex += matchesInRound;
	}

	// Link final winners match to grand final
	if (winnersMatches.length > 0 && grandFinal) {
		const finalWinners = winnersMatches[winnersMatches.length - 1];
		db.prepare('UPDATE matches SET next_match_id = ? WHERE id = ?').run(
			grandFinal.id,
			finalWinners.id
		);
	}

	// Link losers bracket matches and final losers match to grand final
	if (losersMatches.length > 0 && grandFinal) {
		const finalLosers = losersMatches[losersMatches.length - 1];
		db.prepare('UPDATE matches SET next_match_id = ? WHERE id = ?').run(
			grandFinal.id,
			finalLosers.id
		);
	}

	// Handle bye advancements in winners bracket
	for (const match of winnersMatches) {
		const dbMatch = db.prepare('SELECT * FROM matches WHERE id = ?').get(match.id) as Match;
		if (dbMatch.result_type === 'bye' && dbMatch.winner_id && dbMatch.next_match_id) {
			advanceWinner(dbMatch.id, dbMatch.winner_id);
		}
	}

	// Return all matches
	return db
		.prepare('SELECT * FROM matches WHERE tournament_id = ? ORDER BY bracket_type, round, match_number')
		.all(tournamentId) as Match[];
}

function generateSeedPositions(bracketSize: number): number[] {
	if (bracketSize === 2) return [0, 1];

	const positions: number[] = [];
	const halfSize = bracketSize / 2;
	const leftPositions = generateSeedPositions(halfSize);
	const rightPositions = generateSeedPositions(halfSize);

	for (let i = 0; i < halfSize; i++) {
		positions.push(leftPositions[i] * 2);
		positions.push(rightPositions[i] * 2 + 1);
	}

	return positions;
}

function advanceWinner(matchId: number, winnerId: number): void {
	const match = db.prepare('SELECT * FROM matches WHERE id = ?').get(matchId) as Match;
	if (!match.next_match_id) return;

	const nextMatch = db.prepare('SELECT * FROM matches WHERE id = ?').get(match.next_match_id) as Match;

	if (!nextMatch.team1_id) {
		db.prepare('UPDATE matches SET team1_id = ? WHERE id = ?').run(winnerId, match.next_match_id);
	} else if (!nextMatch.team2_id) {
		db.prepare('UPDATE matches SET team2_id = ? WHERE id = ?').run(winnerId, match.next_match_id);
	}

	const updated = db.prepare('SELECT * FROM matches WHERE id = ?').get(match.next_match_id) as Match;
	if (updated.team1_id && updated.team2_id) {
		db.prepare("UPDATE matches SET status = 'ready' WHERE id = ?").run(match.next_match_id);
	}
}
