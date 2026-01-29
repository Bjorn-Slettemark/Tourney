import db, { type Team, type Match } from '../db/index.js';

export interface BracketTeam {
	id: number;
	name: string;
	seed: number;
}

/**
 * Generate a single elimination bracket for a tournament
 */
export function generateSingleElimBracket(tournamentId: number): Match[] {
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
	const rounds = Math.ceil(Math.log2(teams.length));
	const bracketSize = Math.pow(2, rounds);
	const numByes = bracketSize - teams.length;

	// Create seeded matchups
	// Standard seeding: 1 vs 16, 8 vs 9, 4 vs 13, 5 vs 12, 2 vs 15, 7 vs 10, 3 vs 14, 6 vs 11
	const seedPositions = generateSeedPositions(bracketSize);

	// Place teams in bracket positions
	const bracketPositions: (Team | null)[] = new Array(bracketSize).fill(null);
	for (let i = 0; i < teams.length; i++) {
		const position = seedPositions[i];
		bracketPositions[position] = teams[i];
	}

	// Generate all matches
	const matches: Omit<Match, 'id' | 'created_at' | 'updated_at'>[] = [];
	let matchNumber = 1;

	// Track match IDs for linking (we'll update these after insertion)
	const matchIdsByRound: number[][] = [];

	// Generate round 1 matches
	const round1Matches: Omit<Match, 'id' | 'created_at' | 'updated_at'>[] = [];
	for (let i = 0; i < bracketSize; i += 2) {
		const team1 = bracketPositions[i];
		const team2 = bracketPositions[i + 1];

		const isBye = !team1 || !team2;
		const byeWinner = team1 || team2;

		round1Matches.push({
			tournament_id: tournamentId,
			round: 1,
			match_number: matchNumber++,
			bracket_type: 'winners',
			team1_id: team1?.id || null,
			team2_id: team2?.id || null,
			winner_id: isBye ? byeWinner?.id || null : null,
			score_team1: 0,
			score_team2: 0,
			result_type: isBye ? 'bye' : 'pending',
			station_id: null,
			scheduled_time: null,
			status: isBye ? 'completed' : team1 && team2 ? 'ready' : 'pending',
			next_match_id: null,
			loser_next_match_id: null
		});
	}
	matches.push(...round1Matches);

	// Generate subsequent rounds
	for (let round = 2; round <= rounds; round++) {
		const matchesInRound = bracketSize / Math.pow(2, round);
		for (let i = 0; i < matchesInRound; i++) {
			matches.push({
				tournament_id: tournamentId,
				round,
				match_number: matchNumber++,
				bracket_type: round === rounds ? 'grand_final' : 'winners',
				team1_id: null,
				team2_id: null,
				winner_id: null,
				score_team1: 0,
				score_team2: 0,
				result_type: 'pending',
				station_id: null,
				scheduled_time: null,
				status: 'pending',
				next_match_id: null,
				loser_next_match_id: null
			});
		}
	}

	// Insert matches into database
	const insertStmt = db.prepare(`
		INSERT INTO matches (
			tournament_id, round, match_number, bracket_type,
			team1_id, team2_id, winner_id, score_team1, score_team2,
			result_type, station_id, scheduled_time, status,
			next_match_id, loser_next_match_id
		) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
	`);

	const insertedIds: number[] = [];
	for (const match of matches) {
		const result = insertStmt.run(
			match.tournament_id,
			match.round,
			match.match_number,
			match.bracket_type,
			match.team1_id,
			match.team2_id,
			match.winner_id,
			match.score_team1,
			match.score_team2,
			match.result_type,
			match.station_id,
			match.scheduled_time,
			match.status,
			match.next_match_id,
			match.loser_next_match_id
		);
		insertedIds.push(result.lastInsertRowid as number);
	}

	// Link matches to their next matches
	// Round 1 matches link to round 2, round 2 to round 3, etc.
	let matchIndex = 0;
	for (let round = 1; round < rounds; round++) {
		const matchesInRound = bracketSize / Math.pow(2, round);
		const matchesInNextRound = matchesInRound / 2;

		for (let i = 0; i < matchesInRound; i++) {
			const currentMatchId = insertedIds[matchIndex + i];
			const nextRoundStartIndex = matchIndex + matchesInRound;
			const nextMatchIndex = nextRoundStartIndex + Math.floor(i / 2);
			const nextMatchId = insertedIds[nextMatchIndex];

			db.prepare('UPDATE matches SET next_match_id = ? WHERE id = ?').run(
				nextMatchId,
				currentMatchId
			);
		}

		matchIndex += matchesInRound;
	}

	// Handle bye advancements
	for (const match of matches) {
		if (match.result_type === 'bye' && match.winner_id) {
			const dbMatch = db
				.prepare(
					'SELECT * FROM matches WHERE tournament_id = ? AND round = ? AND match_number = ?'
				)
				.get(tournamentId, match.round, match.match_number) as Match;

			if (dbMatch.next_match_id) {
				advanceWinnerToNextMatch(dbMatch.id, match.winner_id);
			}
		}
	}

	// Return all matches
	return db
		.prepare('SELECT * FROM matches WHERE tournament_id = ? ORDER BY round, match_number')
		.all(tournamentId) as Match[];
}

/**
 * Generate seed positions for standard bracket seeding
 * This ensures 1 plays 16/8/4 etc in the final if chalk holds
 */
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

/**
 * Advance winner to the next match
 */
function advanceWinnerToNextMatch(matchId: number, winnerId: number): void {
	const match = db.prepare('SELECT * FROM matches WHERE id = ?').get(matchId) as Match;
	if (!match.next_match_id) return;

	const nextMatch = db.prepare('SELECT * FROM matches WHERE id = ?').get(match.next_match_id) as Match;

	if (!nextMatch.team1_id) {
		db.prepare('UPDATE matches SET team1_id = ? WHERE id = ?').run(winnerId, match.next_match_id);
	} else if (!nextMatch.team2_id) {
		db.prepare('UPDATE matches SET team2_id = ? WHERE id = ?').run(winnerId, match.next_match_id);
	}

	// Check if next match is now ready
	const updated = db.prepare('SELECT * FROM matches WHERE id = ?').get(match.next_match_id) as Match;
	if (updated.team1_id && updated.team2_id) {
		db.prepare("UPDATE matches SET status = 'ready' WHERE id = ?").run(match.next_match_id);
	}
}

/**
 * Get bracket structure for visualization
 */
export function getBracketStructure(tournamentId: number) {
	const matches = db
		.prepare(
			`
		SELECT 
			m.*,
			t1.name as team1_name,
			t1.seed as team1_seed,
			t2.name as team2_name,
			t2.seed as team2_seed,
			tw.name as winner_name
		FROM matches m
		LEFT JOIN teams t1 ON m.team1_id = t1.id
		LEFT JOIN teams t2 ON m.team2_id = t2.id
		LEFT JOIN teams tw ON m.winner_id = tw.id
		WHERE m.tournament_id = ?
		ORDER BY m.round ASC, m.match_number ASC
	`
		)
		.all(tournamentId);

	// Organize by round
	const rounds: Record<number, typeof matches> = {};
	let maxRound = 0;

	for (const match of matches) {
		const m = match as Match;
		if (!rounds[m.round]) {
			rounds[m.round] = [];
		}
		rounds[m.round].push(match);
		maxRound = Math.max(maxRound, m.round);
	}

	return {
		matches,
		rounds,
		totalRounds: maxRound,
		format: 'single_elim'
	};
}
