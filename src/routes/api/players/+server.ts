import { json, type RequestHandler } from '@sveltejs/kit';
import db, { type Player } from '$lib/server/db';

// GET all players
export const GET: RequestHandler = async ({ url }) => {
	const search = url.searchParams.get('search');

	let query = 'SELECT * FROM players';
	const params: unknown[] = [];

	if (search) {
		query += ' WHERE name LIKE ? OR nickname LIKE ?';
		params.push(`%${search}%`, `%${search}%`);
	}

	query += ' ORDER BY created_at DESC';

	const players = db.prepare(query).all(...params);

	return json({ players });
};

// POST create player
export const POST: RequestHandler = async ({ request }) => {
	try {
		const { name, nickname } = await request.json();

		if (!name || !nickname) {
			return json({ error: 'Name and nickname are required' }, { status: 400 });
		}

		// Check if player already exists
		const existing = db
			.prepare('SELECT * FROM players WHERE name = ? AND nickname = ?')
			.get(name, nickname) as Player | undefined;

		if (existing) {
			// Return existing player instead of creating new one
			return json({ player: existing, existing: true });
		}

		const stmt = db.prepare('INSERT INTO players (name, nickname) VALUES (?, ?)');
		const result = stmt.run(name, nickname);

		const player = db
			.prepare('SELECT * FROM players WHERE id = ?')
			.get(result.lastInsertRowid) as Player;

		return json({ player, existing: false }, { status: 201 });
	} catch (error) {
		console.error('Error creating player:', error);
		return json({ error: 'Failed to create player' }, { status: 500 });
	}
};
