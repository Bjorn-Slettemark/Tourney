import { json, type RequestHandler } from '@sveltejs/kit';
import db, { type Player } from '$lib/server/db';

export const GET: RequestHandler = async ({ params }) => {
	const nickname = params.nickname;

	// Find player by nickname
	const player = db
		.prepare('SELECT * FROM players WHERE nickname = ? COLLATE NOCASE')
		.get(nickname) as Player | undefined;

	if (!player) {
		return json({ error: 'Player not found' }, { status: 404 });
	}

	// Get player's matches across all tournaments
	const matches = db
		.prepare(
			`
		SELECT 
			m.id,
			m.round,
			m.match_number,
			m.status,
			m.scheduled_time,
			t.name as tournament_name,
			t.status as tournament_status,
			g.name as game_name,
			myteam.name as team_name,
			opponent.name as opponent_name,
			s.name as station_name,
			s.location as station_location
		FROM matches m
		JOIN tournaments t ON m.tournament_id = t.id
		JOIN games g ON t.game_id = g.id
		LEFT JOIN stations s ON m.station_id = s.id
		-- Find player's team
		JOIN teams myteam ON (m.team1_id = myteam.id OR m.team2_id = myteam.id)
		JOIN team_members tm ON tm.team_id = myteam.id AND tm.player_id = ?
		-- Find opponent team
		LEFT JOIN teams opponent ON (
			(m.team1_id = myteam.id AND m.team2_id = opponent.id) OR
			(m.team2_id = myteam.id AND m.team1_id = opponent.id)
		)
		WHERE m.status != 'completed'
		ORDER BY 
			CASE m.status 
				WHEN 'in_progress' THEN 1 
				WHEN 'ready' THEN 2 
				ELSE 3 
			END,
			m.scheduled_time ASC,
			m.round ASC
	`
		)
		.all(player.id);

	// Get player's tournament registrations
	const registrations = db
		.prepare(
			`
		SELECT 
			tp.tournament_id,
			t.name as tournament_name,
			t.status,
			g.name as game_name,
			tm.name as team_name
		FROM tournament_players tp
		JOIN tournaments t ON tp.tournament_id = t.id
		JOIN games g ON t.game_id = g.id
		LEFT JOIN teams tm ON tp.team_id = tm.id
		WHERE tp.player_id = ?
		ORDER BY t.status, t.scheduled_start ASC
	`
		)
		.all(player.id);

	return json({
		player: {
			name: player.name,
			nickname: player.nickname
		},
		matches,
		registrations
	});
};
