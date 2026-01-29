import db, { type Team, type Match } from '../db/index.js';

/**
 * Generate a round robin bracket where each team plays every other team once
 */
export function generateRoundRobinBracket(tournamentId: number): Match[] {
	// Get teams for this tournament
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

	const insertStmt = db.prepare(`
		INSERT INTO matches (
			tournament_id, round, match_number, bracket_type,
			team1_id, team2_id, winner_id, score_team1, score_team2,
			result_type, station_id, scheduled_time, status,
			next_match_id, loser_next_match_id
		) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
	`);

	// Generate all pairings using round-robin algorithm
	// If odd number of teams, add a "bye" placeholder
	const teamList = [...teams];
	if (teamList.length % 2 !== 0) {
		teamList.push({ id: -1 } as Team); // Bye placeholder
	}

	const n = teamList.length;
	const rounds = n - 1;
	const matchesPerRound = n / 2;

	let matchNumber = 1;

	// Circle method for round-robin scheduling
	for (let round = 1; round <= rounds; round++) {
		for (let match = 0; match < matchesPerRound; match++) {
			const home = match;
			const away = n - 1 - match;

			const team1 = teamList[home];
			const team2 = teamList[away];

			// Skip if either team is the bye placeholder
			if (team1.id === -1 || team2.id === -1) {
				continue;
			}

			insertStmt.run(
				tournamentId,
				round,
				matchNumber++,
				'round_robin',
				team1.id,
				team2.id,
				null,
				0,
				0,
				'pending',
				null,
				null,
				'ready', // All round robin matches start as ready
				null,
				null
			);
		}

		// Rotate teams (keep first team fixed)
		const last = teamList.pop()!;
		teamList.splice(1, 0, last);
	}

	// Return all matches
	return db
		.prepare('SELECT * FROM matches WHERE tournament_id = ? ORDER BY round, match_number')
		.all(tournamentId) as Match[];
}

/**
 * Calculate round robin standings
 */
export function getRoundRobinStandings(tournamentId: number) {
	const teams = db
		.prepare('SELECT * FROM teams WHERE tournament_id = ?')
		.all(tournamentId) as Team[];

	const matches = db
		.prepare("SELECT * FROM matches WHERE tournament_id = ? AND status = 'completed'")
		.all(tournamentId) as Match[];

	const standings = teams.map((team) => {
		let wins = 0;
		let losses = 0;
		let draws = 0;
		let pointsFor = 0;
		let pointsAgainst = 0;

		for (const match of matches) {
			if (match.team1_id === team.id) {
				pointsFor += match.score_team1;
				pointsAgainst += match.score_team2;

				if (match.winner_id === team.id) {
					wins++;
				} else if (match.winner_id) {
					losses++;
				} else {
					draws++;
				}
			} else if (match.team2_id === team.id) {
				pointsFor += match.score_team2;
				pointsAgainst += match.score_team1;

				if (match.winner_id === team.id) {
					wins++;
				} else if (match.winner_id) {
					losses++;
				} else {
					draws++;
				}
			}
		}

		return {
			team,
			wins,
			losses,
			draws,
			pointsFor,
			pointsAgainst,
			pointDiff: pointsFor - pointsAgainst,
			matchPoints: wins * 3 + draws // Standard 3 points for win, 1 for draw
		};
	});

	// Sort by match points, then point differential
	standings.sort((a, b) => {
		if (b.matchPoints !== a.matchPoints) {
			return b.matchPoints - a.matchPoints;
		}
		return b.pointDiff - a.pointDiff;
	});

	return standings;
}
