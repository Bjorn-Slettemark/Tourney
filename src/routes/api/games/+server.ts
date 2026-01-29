import { json, type RequestHandler } from '@sveltejs/kit';
import db from '$lib/server/db';

// GET all games
export const GET: RequestHandler = async () => {
	const games = db.prepare('SELECT * FROM games ORDER BY name ASC').all();
	return json({ games });
};
