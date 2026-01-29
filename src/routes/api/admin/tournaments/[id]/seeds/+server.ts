import { json, type RequestHandler } from '@sveltejs/kit';
import db, { type Tournament } from '$lib/server/db';
import { logAdminAction } from '$lib/server/auth';

// PUT update seeds for players or teams
export const PUT: RequestHandler = async ({ params, request, locals }) => {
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

		const body = await request.json();
		const { playerSeeds, teamSeeds } = body;

		// Update player seeds
		if (playerSeeds && Array.isArray(playerSeeds)) {
			const updateStmt = db.prepare(
				'UPDATE tournament_players SET seed = ? WHERE tournament_id = ? AND player_id = ?'
			);

			for (const { playerId, seed } of playerSeeds) {
				updateStmt.run(seed, params.id, playerId);
			}
		}

		// Update team seeds
		if (teamSeeds && Array.isArray(teamSeeds)) {
			const updateStmt = db.prepare('UPDATE teams SET seed = ? WHERE id = ?');

			for (const { teamId, seed } of teamSeeds) {
				updateStmt.run(seed, teamId);
			}
		}

		logAdminAction(
			locals.admin.id,
			'update_seeds',
			'tournament',
			parseInt(params.id as string),
			null,
			{ playerSeeds, teamSeeds }
		);

		return json({ success: true, message: 'Seeds updated successfully' });
	} catch (error) {
		console.error('Error updating seeds:', error);
		return json(
			{ error: error instanceof Error ? error.message : 'Failed to update seeds' },
			{ status: 500 }
		);
	}
};

// DELETE clear all seeds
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

		// Clear player seeds
		db.prepare('UPDATE tournament_players SET seed = NULL WHERE tournament_id = ?').run(params.id);

		// Clear team seeds
		db.prepare('UPDATE teams SET seed = NULL WHERE tournament_id = ?').run(params.id);

		logAdminAction(
			locals.admin.id,
			'clear_seeds',
			'tournament',
			parseInt(params.id as string),
			null,
			{ cleared: true }
		);

		return json({ success: true, message: 'All seeds cleared' });
	} catch (error) {
		console.error('Error clearing seeds:', error);
		return json(
			{ error: error instanceof Error ? error.message : 'Failed to clear seeds' },
			{ status: 500 }
		);
	}
};
