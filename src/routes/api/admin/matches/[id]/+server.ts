import { json, type RequestHandler } from '@sveltejs/kit';
import db, { type Match, type Tournament } from '$lib/server/db';
import { logAdminAction } from '$lib/server/auth';

// PUT update match (admin only)
export const PUT: RequestHandler = async ({ params, request, locals }) => {
	if (!locals.admin) {
		return json({ error: 'Unauthorized' }, { status: 401 });
	}

	try {
		const oldMatch = db.prepare('SELECT * FROM matches WHERE id = ?').get(params.id) as
			| Match
			| undefined;

		if (!oldMatch) {
			return json({ error: 'Match not found' }, { status: 404 });
		}

		const body = await request.json();
		const {
			team1_id,
			team2_id,
			winner_id,
			score_team1,
			score_team2,
			result_type,
			status,
			station_id,
			scheduled_time
		} = body;

		const updates: string[] = [];
		const values: unknown[] = [];

		if (team1_id !== undefined) {
			updates.push('team1_id = ?');
			values.push(team1_id);
		}
		if (team2_id !== undefined) {
			updates.push('team2_id = ?');
			values.push(team2_id);
		}
		if (winner_id !== undefined) {
			updates.push('winner_id = ?');
			values.push(winner_id);
		}
		if (score_team1 !== undefined) {
			updates.push('score_team1 = ?');
			values.push(score_team1);
		}
		if (score_team2 !== undefined) {
			updates.push('score_team2 = ?');
			values.push(score_team2);
		}
		if (result_type !== undefined) {
			updates.push('result_type = ?');
			values.push(result_type);
		}
		if (status !== undefined) {
			updates.push('status = ?');
			values.push(status);
		}
		if (station_id !== undefined) {
			updates.push('station_id = ?');
			values.push(station_id);
		}
		if (scheduled_time !== undefined) {
			updates.push('scheduled_time = ?');
			values.push(scheduled_time);
		}

		updates.push('updated_at = CURRENT_TIMESTAMP');

		if (updates.length === 1) {
			// Only updated_at
			return json({ error: 'No fields to update' }, { status: 400 });
		}

		values.push(params.id);

		db.prepare(`UPDATE matches SET ${updates.join(', ')} WHERE id = ?`).run(...values);

		const match = db.prepare('SELECT * FROM matches WHERE id = ?').get(params.id) as Match;

		logAdminAction(locals.admin.id, 'update_match', 'match', match.id, oldMatch, match);

		return json({ match });
	} catch (error) {
		console.error('Error updating match:', error);
		return json({ error: 'Failed to update match' }, { status: 500 });
	}
};

// POST complete match (admin only)
export const POST: RequestHandler = async ({ params, request, locals }) => {
	if (!locals.admin) {
		return json({ error: 'Unauthorized' }, { status: 401 });
	}

	try {
		const match = db.prepare('SELECT * FROM matches WHERE id = ?').get(params.id) as
			| Match
			| undefined;

		if (!match) {
			return json({ error: 'Match not found' }, { status: 404 });
		}

		const body = await request.json();
		const { winner_id, score_team1, score_team2, result_type = 'normal' } = body;

		if (!winner_id) {
			return json({ error: 'Winner ID is required' }, { status: 400 });
		}

		// Update current match
		db.prepare(
			`
			UPDATE matches 
			SET winner_id = ?, score_team1 = ?, score_team2 = ?, 
			    result_type = ?, status = 'completed', updated_at = CURRENT_TIMESTAMP
			WHERE id = ?
		`
		).run(winner_id, score_team1 ?? 0, score_team2 ?? 0, result_type, params.id);

		// Advance winner to next match if exists
		if (match.next_match_id) {
			const nextMatch = db
				.prepare('SELECT * FROM matches WHERE id = ?')
				.get(match.next_match_id) as Match;

			// Determine which slot (team1 or team2) based on match number
			if (!nextMatch.team1_id) {
				db.prepare('UPDATE matches SET team1_id = ? WHERE id = ?').run(
					winner_id,
					match.next_match_id
				);
			} else {
				db.prepare('UPDATE matches SET team2_id = ? WHERE id = ?').run(
					winner_id,
					match.next_match_id
				);
			}

			// Check if next match is ready
			const updatedNextMatch = db
				.prepare('SELECT * FROM matches WHERE id = ?')
				.get(match.next_match_id) as Match;
			if (updatedNextMatch.team1_id && updatedNextMatch.team2_id) {
				db.prepare("UPDATE matches SET status = 'ready' WHERE id = ?").run(match.next_match_id);
			}
		}

		// Handle loser bracket for double elimination
		if (match.loser_next_match_id) {
			const loserId =
				winner_id === match.team1_id ? match.team2_id : match.team1_id;
			const loserMatch = db
				.prepare('SELECT * FROM matches WHERE id = ?')
				.get(match.loser_next_match_id) as Match;

			if (!loserMatch.team1_id) {
				db.prepare('UPDATE matches SET team1_id = ? WHERE id = ?').run(
					loserId,
					match.loser_next_match_id
				);
			} else {
				db.prepare('UPDATE matches SET team2_id = ? WHERE id = ?').run(
					loserId,
					match.loser_next_match_id
				);
			}
		}

		// Check if tournament is complete (no more pending matches)
		const pendingMatches = db
			.prepare(
				"SELECT COUNT(*) as count FROM matches WHERE tournament_id = ? AND status != 'completed'"
			)
			.get(match.tournament_id) as { count: number };

		if (pendingMatches.count === 0) {
			db.prepare(
				"UPDATE tournaments SET status = 'completed', completed_at = CURRENT_TIMESTAMP WHERE id = ?"
			).run(match.tournament_id);
		}

		const updatedMatch = db.prepare('SELECT * FROM matches WHERE id = ?').get(params.id);

		logAdminAction(locals.admin.id, 'complete_match', 'match', match.id, match, updatedMatch);

		return json({ match: updatedMatch, tournamentComplete: pendingMatches.count === 0 });
	} catch (error) {
		console.error('Error completing match:', error);
		return json({ error: 'Failed to complete match' }, { status: 500 });
	}
};
