import db, { type Team, type Match } from '../db/index.js';

interface SwissTeam extends Team {
	score: number;
	opponents: number[];
}

/**
 * Generate initial round for Swiss system tournament
 * Subsequent rounds are generated after each round completes
 */
export function generateSwissRound(tournamentId: number, roundNumber: number = 1): Match[] {
	// Get teams with their current scores
	const teams = db
		.prepare(
			`
		SELECT t.*, 
			COALESCE((
				SELECT SUM(CASE WHEN m.winner_id = t.id THEN 1 ELSE 0 END)
				FROM matches m 
				WHERE m.tournament_id = t.tournament_id 
				AND (m.team1_id = t.id OR m.team2_id = t.id)
				AND m.status = 'completed'
			), 0) as score
		FROM teams t
		WHERE t.tournament_id = ?
		ORDER BY score DESC, seed ASC
	`
		)
		.all(tournamentId) as SwissTeam[];

	if (teams.length < 2) {
		throw new Error('Need at least 2 teams to generate a round');
	}

	// Get previous opponents for each team
	const previousMatches = db
		.prepare(
			`
		SELECT team1_id, team2_id FROM matches 
		WHERE tournament_id = ? AND bracket_type = 'swiss'
	`
		)
		.all(tournamentId) as { team1_id: number; team2_id: number }[];

	const opponentMap = new Map<number, Set<number>>();
	for (const team of teams) {
		opponentMap.set(team.id, new Set());
	}

	for (const match of previousMatches) {
		if (match.team1_id && match.team2_id) {
			opponentMap.get(match.team1_id)?.add(match.team2_id);
			opponentMap.get(match.team2_id)?.add(match.team1_id);
		}
	}

	// Pair teams with similar scores, avoiding rematches
	const pairs: [SwissTeam, SwissTeam][] = [];
	const paired = new Set<number>();

	for (const team of teams) {
		if (paired.has(team.id)) continue;

		// Find best opponent (similar score, haven't played before)
		let bestOpponent: SwissTeam | null = null;

		for (const opponent of teams) {
			if (opponent.id === team.id) continue;
			if (paired.has(opponent.id)) continue;
			if (opponentMap.get(team.id)?.has(opponent.id)) continue;

			// Prefer opponents with similar scores
			if (!bestOpponent || Math.abs(opponent.score - team.score) < Math.abs(bestOpponent.score - team.score)) {
				bestOpponent = opponent;
			}
		}

		if (bestOpponent) {
			pairs.push([team, bestOpponent]);
			paired.add(team.id);
			paired.add(bestOpponent.id);
		}
	}

	// Handle bye if odd number of teams
	const byeTeam = teams.find((t) => !paired.has(t.id));

	// Insert matches
	const insertStmt = db.prepare(`
		INSERT INTO matches (
			tournament_id, round, match_number, bracket_type,
			team1_id, team2_id, winner_id, score_team1, score_team2,
			result_type, station_id, scheduled_time, status,
			next_match_id, loser_next_match_id
		) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
	`);

	let matchNumber = 1;

	// Get existing match count for this round
	const existingCount = db
		.prepare('SELECT COUNT(*) as count FROM matches WHERE tournament_id = ? AND round = ?')
		.get(tournamentId, roundNumber) as { count: number };
	matchNumber = existingCount.count + 1;

	for (const [team1, team2] of pairs) {
		insertStmt.run(
			tournamentId,
			roundNumber,
			matchNumber++,
			'swiss',
			team1.id,
			team2.id,
			null,
			0,
			0,
			'pending',
			null,
			null,
			'ready',
			null,
			null
		);
	}

	// Add bye match if needed
	if (byeTeam) {
		insertStmt.run(
			tournamentId,
			roundNumber,
			matchNumber++,
			'swiss',
			byeTeam.id,
			null,
			byeTeam.id, // Bye team wins by default
			1,
			0,
			'bye',
			null,
			null,
			'completed',
			null,
			null
		);
	}

	// Return matches for this round
	return db
		.prepare('SELECT * FROM matches WHERE tournament_id = ? AND round = ? ORDER BY match_number')
		.all(tournamentId, roundNumber) as Match[];
}

/**
 * Calculate Swiss standings
 */
export function getSwissStandings(tournamentId: number) {
	const teams = db
		.prepare('SELECT * FROM teams WHERE tournament_id = ?')
		.all(tournamentId) as Team[];

	const matches = db
		.prepare("SELECT * FROM matches WHERE tournament_id = ? AND bracket_type = 'swiss' AND status = 'completed'")
		.all(tournamentId) as Match[];

	const standings = teams.map((team) => {
		let wins = 0;
		let losses = 0;
		let buchholz = 0; // Sum of opponents' scores

		// Get opponents and calculate wins/losses
		const opponents: number[] = [];

		for (const match of matches) {
			if (match.team1_id === team.id) {
				if (match.team2_id) opponents.push(match.team2_id);
				if (match.winner_id === team.id) wins++;
				else if (match.winner_id) losses++;
			} else if (match.team2_id === team.id) {
				if (match.team1_id) opponents.push(match.team1_id);
				if (match.winner_id === team.id) wins++;
				else if (match.winner_id) losses++;
			}
		}

		// Calculate Buchholz (tiebreaker: sum of opponents' wins)
		for (const oppId of opponents) {
			const oppWins = matches.filter((m) => m.winner_id === oppId).length;
			buchholz += oppWins;
		}

		return {
			team,
			wins,
			losses,
			buchholz,
			played: wins + losses
		};
	});

	// Sort by wins, then by Buchholz (tiebreaker)
	standings.sort((a, b) => {
		if (b.wins !== a.wins) return b.wins - a.wins;
		return b.buchholz - a.buchholz;
	});

	return standings;
}

/**
 * Check if a new Swiss round should be generated
 */
export function shouldGenerateNextSwissRound(tournamentId: number, totalRounds: number): boolean {
	const completedRounds = db
		.prepare(
			`
		SELECT MAX(round) as maxRound FROM matches 
		WHERE tournament_id = ? AND bracket_type = 'swiss'
	`
		)
		.get(tournamentId) as { maxRound: number | null };

	const currentRound = completedRounds.maxRound || 0;

	if (currentRound >= totalRounds) {
		return false;
	}

	// Check if all matches in current round are completed
	const incompleteMatches = db
		.prepare(
			`
		SELECT COUNT(*) as count FROM matches 
		WHERE tournament_id = ? AND round = ? AND status != 'completed'
	`
		)
		.get(tournamentId, currentRound) as { count: number };

	return incompleteMatches.count === 0;
}
