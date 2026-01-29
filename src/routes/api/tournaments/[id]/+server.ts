import { json, type RequestHandler } from '@sveltejs/kit';
import db, { type Tournament } from '$lib/server/db';
import { logAdminAction } from '$lib/server/auth';

// GET single tournament
export const GET: RequestHandler = async ({ params }) => {
	const tournament = db
		.prepare(
			`
		SELECT 
			t.*,
			g.name as game_name,
			g.slug as game_slug,
			g.icon as game_icon,
			(SELECT COUNT(*) FROM tournament_players WHERE tournament_id = t.id) as player_count
		FROM tournaments t
		LEFT JOIN games g ON t.game_id = g.id
		WHERE t.id = ?
	`
		)
		.get(params.id);

	if (!tournament) {
		return json({ error: 'Tournament not found' }, { status: 404 });
	}

	// Get players in this tournament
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

	// Get teams in this tournament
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

	return json({ tournament, players, teams });
};

// PUT update tournament (admin only)
export const PUT: RequestHandler = async ({ params, request, locals }) => {
	if (!locals.admin) {
		return json({ error: 'Unauthorized' }, { status: 401 });
	}

	try {
		const oldTournament = db
			.prepare('SELECT * FROM tournaments WHERE id = ?')
			.get(params.id) as Tournament | undefined;

		if (!oldTournament) {
			return json({ error: 'Tournament not found' }, { status: 404 });
		}

		const body = await request.json();
		const {
			name,
			game_id,
			format,
			status,
			team_size,
			best_of,
			max_players,
			description,
			rules,
			scheduled_start
		} = body;

		// Build update query dynamically
		const updates: string[] = [];
		const values: unknown[] = [];

		if (name !== undefined) {
			updates.push('name = ?');
			values.push(name);
		}
		if (game_id !== undefined) {
			updates.push('game_id = ?');
			values.push(game_id);
		}
		if (format !== undefined) {
			updates.push('format = ?');
			values.push(format);
		}
		if (status !== undefined) {
			updates.push('status = ?');
			values.push(status);
			if (status === 'in_progress' && !oldTournament.actual_start) {
				updates.push('actual_start = CURRENT_TIMESTAMP');
			}
			if (status === 'completed') {
				updates.push('completed_at = CURRENT_TIMESTAMP');
			}
		}
		if (team_size !== undefined) {
			updates.push('team_size = ?');
			values.push(team_size);
		}
		if (best_of !== undefined) {
			updates.push('best_of = ?');
			values.push(best_of);
		}
		if (max_players !== undefined) {
			updates.push('max_players = ?');
			values.push(max_players);
		}
		if (description !== undefined) {
			updates.push('description = ?');
			values.push(description);
		}
		if (rules !== undefined) {
			updates.push('rules = ?');
			values.push(rules);
		}
		if (scheduled_start !== undefined) {
			updates.push('scheduled_start = ?');
			values.push(scheduled_start);
		}

		if (updates.length === 0) {
			return json({ error: 'No fields to update' }, { status: 400 });
		}

		values.push(params.id);

		db.prepare(`UPDATE tournaments SET ${updates.join(', ')} WHERE id = ?`).run(...values);

		const tournament = db
			.prepare('SELECT * FROM tournaments WHERE id = ?')
			.get(params.id) as Tournament;

		logAdminAction(
			locals.admin.id,
			'update_tournament',
			'tournament',
			tournament.id,
			oldTournament,
			tournament
		);

		return json({ tournament });
	} catch (error) {
		console.error('Error updating tournament:', error);
		return json({ error: 'Failed to update tournament' }, { status: 500 });
	}
};

// DELETE tournament (admin only)
export const DELETE: RequestHandler = async ({ params, locals }) => {
	if (!locals.admin) {
		return json({ error: 'Unauthorized' }, { status: 401 });
	}

	try {
		const tournament = db
			.prepare('SELECT * FROM tournaments WHERE id = ?')
			.get(params.id) as Tournament | undefined;

		if (!tournament) {
			return json({ error: 'Tournament not found' }, { status: 404 });
		}

		db.prepare('DELETE FROM tournaments WHERE id = ?').run(params.id);

		logAdminAction(
			locals.admin.id,
			'delete_tournament',
			'tournament',
			tournament.id,
			tournament,
			null
		);

		return json({ success: true });
	} catch (error) {
		console.error('Error deleting tournament:', error);
		return json({ error: 'Failed to delete tournament' }, { status: 500 });
	}
};
