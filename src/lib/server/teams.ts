import db, { type Player, type Team, type TournamentPlayer } from './db/index.js';

export interface TeamFormationOptions {
	tournamentId: number;
	teamSize: number;
	useSeeds?: boolean;
}

/**
 * Auto-form teams using snake draft for balanced teams
 */
export function formTeamsSnakeDraft(options: TeamFormationOptions): Team[] {
	const { tournamentId, teamSize, useSeeds = false } = options;

	// Get players registered for this tournament
	const players = db
		.prepare(
			`
		SELECT tp.*, p.name, p.nickname
		FROM tournament_players tp
		JOIN players p ON tp.player_id = p.id
		WHERE tp.tournament_id = ?
		ORDER BY ${useSeeds ? 'tp.seed ASC NULLS LAST,' : ''} tp.registered_at ASC
	`
		)
		.all(tournamentId) as (TournamentPlayer & { name: string; nickname: string })[];

	if (players.length === 0) {
		throw new Error('No players registered for this tournament');
	}

	// For team_size 1 (solo), each player is their own team
	if (teamSize === 1) {
		return createSoloTeams(tournamentId, players);
	}

	// Calculate number of teams
	const numTeams = Math.ceil(players.length / teamSize);

	// Snake draft
	const teamPlayers: (TournamentPlayer & { name: string; nickname: string })[][] = Array.from(
		{ length: numTeams },
		() => []
	);

	let direction = 1;
	let teamIndex = 0;

	for (const player of players) {
		teamPlayers[teamIndex].push(player);

		// Snake: reverse direction at ends
		if (teamIndex === numTeams - 1 && direction === 1) {
			direction = -1;
		} else if (teamIndex === 0 && direction === -1) {
			direction = 1;
		} else {
			teamIndex += direction;
		}
	}

	// Create teams in database
	const teams: Team[] = [];
	const insertTeam = db.prepare(
		'INSERT INTO teams (tournament_id, name, seed) VALUES (?, ?, ?)'
	);
	const insertMember = db.prepare(
		'INSERT INTO team_members (team_id, player_id) VALUES (?, ?)'
	);
	const updateTournamentPlayer = db.prepare(
		'UPDATE tournament_players SET team_id = ? WHERE tournament_id = ? AND player_id = ?'
	);

	for (let i = 0; i < teamPlayers.length; i++) {
		const members = teamPlayers[i];
		if (members.length === 0) continue;

		// Generate team name from member nicknames
		const teamName =
			members.length === 1
				? members[0].nickname
				: `Team ${String.fromCharCode(65 + i)}`; // Team A, Team B, etc.

		const result = insertTeam.run(tournamentId, teamName, i + 1);
		const teamId = result.lastInsertRowid as number;

		// Add members to team
		for (const member of members) {
			insertMember.run(teamId, member.player_id);
			updateTournamentPlayer.run(teamId, tournamentId, member.player_id);
		}

		const team = db.prepare('SELECT * FROM teams WHERE id = ?').get(teamId) as Team;
		teams.push(team);
	}

	return teams;
}

/**
 * Create solo teams (each player is their own team)
 */
function createSoloTeams(
	tournamentId: number,
	players: (TournamentPlayer & { name: string; nickname: string })[]
): Team[] {
	const teams: Team[] = [];
	const insertTeam = db.prepare(
		'INSERT INTO teams (tournament_id, name, seed) VALUES (?, ?, ?)'
	);
	const insertMember = db.prepare(
		'INSERT INTO team_members (team_id, player_id) VALUES (?, ?)'
	);
	const updateTournamentPlayer = db.prepare(
		'UPDATE tournament_players SET team_id = ? WHERE tournament_id = ? AND player_id = ?'
	);

	for (let i = 0; i < players.length; i++) {
		const player = players[i];
		const seed = player.seed || i + 1;

		const result = insertTeam.run(tournamentId, player.nickname, seed);
		const teamId = result.lastInsertRowid as number;

		insertMember.run(teamId, player.player_id);
		updateTournamentPlayer.run(teamId, tournamentId, player.player_id);

		const team = db.prepare('SELECT * FROM teams WHERE id = ?').get(teamId) as Team;
		teams.push(team);
	}

	return teams;
}

/**
 * Manually create a team
 */
export function createTeam(
	tournamentId: number,
	name: string,
	playerIds: number[],
	seed?: number
): Team {
	const insertTeam = db.prepare(
		'INSERT INTO teams (tournament_id, name, seed) VALUES (?, ?, ?)'
	);
	const insertMember = db.prepare(
		'INSERT INTO team_members (team_id, player_id) VALUES (?, ?)'
	);
	const updateTournamentPlayer = db.prepare(
		'UPDATE tournament_players SET team_id = ? WHERE tournament_id = ? AND player_id = ?'
	);

	const result = insertTeam.run(tournamentId, name, seed || null);
	const teamId = result.lastInsertRowid as number;

	for (const playerId of playerIds) {
		insertMember.run(teamId, playerId);
		updateTournamentPlayer.run(teamId, tournamentId, playerId);
	}

	return db.prepare('SELECT * FROM teams WHERE id = ?').get(teamId) as Team;
}

/**
 * Update team seeds
 */
export function updateTeamSeeds(teamSeeds: { teamId: number; seed: number }[]): void {
	const updateStmt = db.prepare('UPDATE teams SET seed = ? WHERE id = ?');

	for (const { teamId, seed } of teamSeeds) {
		updateStmt.run(seed, teamId);
	}
}

/**
 * Delete all teams for a tournament
 */
export function deleteTeamsForTournament(tournamentId: number): void {
	// Clear team assignments from tournament_players
	db.prepare('UPDATE tournament_players SET team_id = NULL WHERE tournament_id = ?').run(
		tournamentId
	);

	// Delete teams (team_members will be deleted by CASCADE)
	db.prepare('DELETE FROM teams WHERE tournament_id = ?').run(tournamentId);
}
