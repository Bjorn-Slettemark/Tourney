import { json, type RequestHandler } from '@sveltejs/kit';
import db, { type Tournament, type Player } from '$lib/server/db';

// POST sign up for tournament
export const POST: RequestHandler = async ({ params, request }) => {
	try {
		const { player_id } = await request.json();

		if (!player_id) {
			return json({ error: 'Player ID is required' }, { status: 400 });
		}

		// Check tournament exists and is in registration
		const tournament = db
			.prepare('SELECT * FROM tournaments WHERE id = ?')
			.get(params.id) as Tournament | undefined;

		if (!tournament) {
			return json({ error: 'Tournament not found' }, { status: 404 });
		}

		if (tournament.status !== 'registration') {
			return json({ error: 'Tournament is not accepting registrations' }, { status: 400 });
		}

		// Check player exists
		const player = db
			.prepare('SELECT * FROM players WHERE id = ?')
			.get(player_id) as Player | undefined;

		if (!player) {
			return json({ error: 'Player not found' }, { status: 404 });
		}

		// Check if already registered
		const existing = db
			.prepare('SELECT * FROM tournament_players WHERE tournament_id = ? AND player_id = ?')
			.get(params.id, player_id);

		if (existing) {
			return json({ error: 'Player already registered for this tournament' }, { status: 400 });
		}

		// Check max players
		if (tournament.max_players) {
			const count = db
				.prepare('SELECT COUNT(*) as count FROM tournament_players WHERE tournament_id = ?')
				.get(params.id) as { count: number };

			if (count.count >= tournament.max_players) {
				return json({ error: 'Tournament is full' }, { status: 400 });
			}
		}

		// Register player
		const stmt = db.prepare(
			'INSERT INTO tournament_players (tournament_id, player_id) VALUES (?, ?)'
		);
		stmt.run(params.id, player_id);

		return json({ success: true, message: 'Successfully registered for tournament' });
	} catch (error) {
		console.error('Error signing up for tournament:', error);
		return json({ error: 'Failed to sign up for tournament' }, { status: 500 });
	}
};

// DELETE unregister from tournament
export const DELETE: RequestHandler = async ({ params, request }) => {
	try {
		const { player_id } = await request.json();

		if (!player_id) {
			return json({ error: 'Player ID is required' }, { status: 400 });
		}

		const tournament = db
			.prepare('SELECT * FROM tournaments WHERE id = ?')
			.get(params.id) as Tournament | undefined;

		if (!tournament) {
			return json({ error: 'Tournament not found' }, { status: 404 });
		}

		if (tournament.status !== 'registration') {
			return json({ error: 'Cannot unregister from tournament that has started' }, { status: 400 });
		}

		db.prepare(
			'DELETE FROM tournament_players WHERE tournament_id = ? AND player_id = ?'
		).run(params.id, player_id);

		return json({ success: true });
	} catch (error) {
		console.error('Error unregistering from tournament:', error);
		return json({ error: 'Failed to unregister from tournament' }, { status: 500 });
	}
};
