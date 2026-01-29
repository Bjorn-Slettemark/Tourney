import { json, type RequestHandler } from '@sveltejs/kit';
import db, { type Station } from '$lib/server/db';
import { logAdminAction } from '$lib/server/auth';

// GET single station
export const GET: RequestHandler = async ({ params }) => {
	const station = db.prepare('SELECT * FROM stations WHERE id = ?').get(params.id) as Station | undefined;

	if (!station) {
		return json({ error: 'Station not found' }, { status: 404 });
	}

	return json({
		station: {
			...station,
			game_types_parsed: station.game_types ? JSON.parse(station.game_types) : []
		}
	});
};

// PUT update station (admin only)
export const PUT: RequestHandler = async ({ params, request, locals }) => {
	if (!locals.admin) {
		return json({ error: 'Unauthorized' }, { status: 401 });
	}

	try {
		const station = db.prepare('SELECT * FROM stations WHERE id = ?').get(params.id) as Station | undefined;

		if (!station) {
			return json({ error: 'Station not found' }, { status: 404 });
		}

		const body = await request.json();
		const { name, location, game_types, is_available } = body;

		const updates: string[] = [];
		const values: unknown[] = [];

		if (name !== undefined) {
			updates.push('name = ?');
			values.push(name);
		}
		if (location !== undefined) {
			updates.push('location = ?');
			values.push(location);
		}
		if (game_types !== undefined) {
			updates.push('game_types = ?');
			values.push(Array.isArray(game_types) ? JSON.stringify(game_types) : game_types);
		}
		if (is_available !== undefined) {
			updates.push('is_available = ?');
			values.push(is_available ? 1 : 0);
		}

		if (updates.length === 0) {
			return json({ error: 'No fields to update' }, { status: 400 });
		}

		values.push(params.id);

		db.prepare(`UPDATE stations SET ${updates.join(', ')} WHERE id = ?`).run(...values);

		const updatedStation = db.prepare('SELECT * FROM stations WHERE id = ?').get(params.id) as Station;

		logAdminAction(locals.admin.id, 'update_station', 'station', updatedStation.id, station, updatedStation);

		return json({
			station: {
				...updatedStation,
				game_types_parsed: updatedStation.game_types ? JSON.parse(updatedStation.game_types) : []
			}
		});
	} catch (error) {
		console.error('Error updating station:', error);
		return json({ error: 'Failed to update station' }, { status: 500 });
	}
};

// DELETE station (admin only)
export const DELETE: RequestHandler = async ({ params, locals }) => {
	if (!locals.admin) {
		return json({ error: 'Unauthorized' }, { status: 401 });
	}

	try {
		const station = db.prepare('SELECT * FROM stations WHERE id = ?').get(params.id) as Station | undefined;

		if (!station) {
			return json({ error: 'Station not found' }, { status: 404 });
		}

		// Check if station is assigned to any active matches
		const activeMatches = db
			.prepare("SELECT COUNT(*) as count FROM matches WHERE station_id = ? AND status != 'completed'")
			.get(params.id) as { count: number };

		if (activeMatches.count > 0) {
			return json(
				{ error: 'Cannot delete station with active matches assigned' },
				{ status: 400 }
			);
		}

		// Clear station from any matches
		db.prepare('UPDATE matches SET station_id = NULL WHERE station_id = ?').run(params.id);

		// Delete the station
		db.prepare('DELETE FROM stations WHERE id = ?').run(params.id);

		logAdminAction(locals.admin.id, 'delete_station', 'station', station.id, station, null);

		return json({ success: true });
	} catch (error) {
		console.error('Error deleting station:', error);
		return json({ error: 'Failed to delete station' }, { status: 500 });
	}
};
