// @ts-nocheck
import type { PageServerLoad } from './$types';
import db from '$lib/server/db';

export const load = async () => {
	const tournaments = db
		.prepare(
			`
		SELECT 
			t.*,
			g.name as game_name,
			(SELECT COUNT(*) FROM tournament_players WHERE tournament_id = t.id) as player_count
		FROM tournaments t
		LEFT JOIN games g ON t.game_id = g.id
		ORDER BY t.created_at DESC
	`
		)
		.all();

	return { tournaments };
};
;null as any as PageServerLoad;