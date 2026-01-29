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

	const matches = db
		.prepare(
			`
		SELECT 
			m.*,
			t1.name as team1_name,
			t1.seed as team1_seed,
			t2.name as team2_name,
			t2.seed as team2_seed,
			tw.name as winner_name,
			s.name as station_name,
			s.location as station_location
		FROM matches m
		LEFT JOIN teams t1 ON m.team1_id = t1.id
		LEFT JOIN teams t2 ON m.team2_id = t2.id
		LEFT JOIN teams tw ON m.winner_id = tw.id
		LEFT JOIN stations s ON m.station_id = s.id
		WHERE m.tournament_id = ?
		ORDER BY m.round ASC, m.match_number ASC
	`
		)
		.all(params.id);

	return { tournament, matches };
};
