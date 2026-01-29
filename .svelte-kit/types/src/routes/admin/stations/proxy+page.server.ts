// @ts-nocheck
import type { PageServerLoad } from './$types';
import db, { type Station } from '$lib/server/db';

export const load = async () => {
	const stations = db.prepare('SELECT * FROM stations ORDER BY name').all() as Station[];

	// Parse game_types JSON for each station
	const parsedStations = stations.map((station) => ({
		...station,
		game_types_parsed: station.game_types ? JSON.parse(station.game_types) : []
	}));

	return { stations: parsedStations };
};
;null as any as PageServerLoad;