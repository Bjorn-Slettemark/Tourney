// @ts-nocheck
import type { PageServerLoad } from './$types';
import db from '$lib/server/db';

export const load = async ({ params }: Parameters<PageServerLoad>[0]) => {
	const tournament = db
		.prepare(
			`
		SELECT 
			t.*,
			g.name as game_name
		FROM tournaments t
		LEFT JOIN games g ON t.game_id = g.id
		WHERE t.id = ?
	`
		)
		.get(params.id);

	const players = db
		.prepare(
			`
		SELECT 
			tp.*,
			p.name as player_name,
			p.nickname as player_nickname,
			tm.name as team_name
		FROM tournament_players tp
		JOIN players p ON tp.player_id = p.id
		LEFT JOIN teams tm ON tp.team_id = tm.id
		WHERE tp.tournament_id = ?
		ORDER BY tp.seed ASC, tp.registered_at ASC
	`
		)
		.all(params.id);

	const teams = db
		.prepare(
			`
		SELECT 
			t.*,
			(SELECT GROUP_CONCAT(p.nickname, ', ') 
			 FROM team_members tm 
			 JOIN players p ON tm.player_id = p.id 
			 WHERE tm.team_id = t.id) as member_names
		FROM teams t
		WHERE t.tournament_id = ?
		ORDER BY t.seed ASC
	`
		)
		.all(params.id);

	return { tournament, players, teams };
};
