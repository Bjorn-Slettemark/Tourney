// @ts-nocheck
import type { PageServerLoad } from './$types';
import db from '$lib/server/db';

export const load = async ({ params }: Parameters<PageServerLoad>[0]) => {
	const tournament = db
		.prepare(
			`
		SELECT 
			t.*,
			g.name as game_name,
			(SELECT COUNT(*) FROM tournament_players WHERE tournament_id = t.id) as player_count
		FROM tournaments t
		LEFT JOIN games g ON t.game_id = g.id
		WHERE t.id = ?
	`
		)
		.get(params.id);

	const games = db.prepare('SELECT * FROM games ORDER BY name').all();

	return { tournament, games };
};
