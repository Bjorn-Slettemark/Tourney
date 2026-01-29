// @ts-nocheck
import type { PageServerLoad } from './$types';
import db from '$lib/server/db';

export const load = async () => {
	// Get statistics
	const activeTournaments = db
		.prepare("SELECT COUNT(*) as count FROM tournaments WHERE status = 'in_progress'")
		.get() as { count: number };

	const totalPlayers = db.prepare('SELECT COUNT(*) as count FROM players').get() as {
		count: number;
	};

	const matchesToday = db
		.prepare(
			"SELECT COUNT(*) as count FROM matches WHERE date(scheduled_time) = date('now') OR date(updated_at) = date('now')"
		)
		.get() as { count: number };

	const availableStations = db
		.prepare('SELECT COUNT(*) as count FROM stations WHERE is_available = 1')
		.get() as { count: number };

	// Get live tournaments
	const liveTournaments = db
		.prepare(
			`
		SELECT t.*, g.name as game_name 
		FROM tournaments t 
		LEFT JOIN games g ON t.game_id = g.id 
		WHERE t.status = 'in_progress'
		ORDER BY t.actual_start DESC
		LIMIT 5
	`
		)
		.all();

	// Get recent admin activity
	const recentActivity = db
		.prepare(
			`
		SELECT al.*, a.username as admin_username
		FROM admin_log al
		LEFT JOIN admins a ON al.admin_id = a.id
		ORDER BY al.created_at DESC
		LIMIT 10
	`
		)
		.all();

	return {
		stats: {
			activeTournaments: activeTournaments.count,
			totalPlayers: totalPlayers.count,
			matchesToday: matchesToday.count,
			availableStations: availableStations.count
		},
		liveTournaments,
		recentActivity
	};
};
;null as any as PageServerLoad;