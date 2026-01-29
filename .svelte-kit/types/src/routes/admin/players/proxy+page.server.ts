// @ts-nocheck
import type { PageServerLoad } from './$types';
import db from '$lib/server/db';

export const load = async () => {
	const players = db
		.prepare(
			`
		SELECT 
			p.*,
			(SELECT COUNT(*) FROM tournament_players WHERE player_id = p.id) as tournament_count
		FROM players p
		ORDER BY p.created_at DESC
	`
		)
		.all();

	return { players };
};
;null as any as PageServerLoad;