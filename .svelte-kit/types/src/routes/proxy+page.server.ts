// @ts-nocheck
import type { PageServerLoad } from './$types';
import db from '$lib/server/db';

export const load = async () => {
	// Get live tournaments (in_progress)
	const liveTournaments = db
		.prepare(
			`
		SELECT 
			t.*,
			g.name as game_name,
			(SELECT COUNT(*) FROM tournament_players WHERE tournament_id = t.id) as player_count
		FROM tournaments t
		LEFT JOIN games g ON t.game_id = g.id
		WHERE t.status = 'in_progress'
		ORDER BY t.actual_start DESC
	`
		)
		.all();

	// Get upcoming tournaments (registration)
	const upcomingTournaments = db
		.prepare(
			`
		SELECT 
			t.*,
			g.name as game_name,
			(SELECT COUNT(*) FROM tournament_players WHERE tournament_id = t.id) as player_count
		FROM tournaments t
		LEFT JOIN games g ON t.game_id = g.id
		WHERE t.status = 'registration'
		ORDER BY t.scheduled_start ASC
	`
		)
		.all();

	// Get completed tournaments
	const completedTournaments = db
		.prepare(
			`
		SELECT 
			t.*,
			g.name as game_name,
			(SELECT COUNT(*) FROM tournament_players WHERE tournament_id = t.id) as player_count,
			(SELECT tm.name FROM teams tm 
			 JOIN matches m ON m.winner_id = tm.id 
			 WHERE m.tournament_id = t.id AND m.next_match_id IS NULL 
			 LIMIT 1) as winner_name
		FROM tournaments t
		LEFT JOIN games g ON t.game_id = g.id
		WHERE t.status = 'completed'
		ORDER BY t.completed_at DESC
		LIMIT 6
	`
		)
		.all();

	return {
		liveTournaments,
		upcomingTournaments,
		completedTournaments
	};
};
;null as any as PageServerLoad;