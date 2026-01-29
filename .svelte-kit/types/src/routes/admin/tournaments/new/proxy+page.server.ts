// @ts-nocheck
import type { PageServerLoad } from './$types';
import db from '$lib/server/db';

export const load = async () => {
	const games = db.prepare('SELECT * FROM games ORDER BY name').all();
	return { games };
};
;null as any as PageServerLoad;