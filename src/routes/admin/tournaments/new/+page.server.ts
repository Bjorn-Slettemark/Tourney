import type { PageServerLoad } from './$types';
import db from '$lib/server/db';

export const load: PageServerLoad = async () => {
	const games = db.prepare('SELECT * FROM games ORDER BY name').all();
	return { games };
};
