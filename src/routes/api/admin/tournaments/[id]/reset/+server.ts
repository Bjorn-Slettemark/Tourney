import { json, type RequestHandler } from '@sveltejs/kit';
import db, { type Tournament } from '$lib/server/db';
import { logAdminAction } from '$lib/server/auth';

// POST reset tournament - delete matches and teams, set back to registration
export const POST: RequestHandler = async ({ params, request, locals }) => {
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

		const body = await request.json().catch(() => ({}));
		const { keepPlayers = true, resetSeeds = true } = body;

		// Delete all matches for this tournament
		const matchCount = db
			.prepare('SELECT COUNT(*) as count FROM matches WHERE tournament_id = ?')
			.get(params.id) as { count: number };
		
		db.prepare('DELETE FROM matches WHERE tournament_id = ?').run(params.id);

		// Clear team assignments from tournament_players
		db.prepare('UPDATE tournament_players SET team_id = NULL WHERE tournament_id = ?').run(params.id);

		// Reset seeds if requested
		if (resetSeeds) {
			db.prepare('UPDATE tournament_players SET seed = NULL WHERE tournament_id = ?').run(params.id);
		}

		// Delete all teams for this tournament
		const teamCount = db
			.prepare('SELECT COUNT(*) as count FROM teams WHERE tournament_id = ?')
			.get(params.id) as { count: number };
		
		db.prepare('DELETE FROM teams WHERE tournament_id = ?').run(params.id);

		// Optionally remove all players
		let playerCount = 0;
		if (!keepPlayers) {
			const count = db
				.prepare('SELECT COUNT(*) as count FROM tournament_players WHERE tournament_id = ?')
				.get(params.id) as { count: number };
			playerCount = count.count;
			db.prepare('DELETE FROM tournament_players WHERE tournament_id = ?').run(params.id);
		}

		// Reset tournament status to registration
		db.prepare(`
			UPDATE tournaments 
			SET status = 'registration', 
			    actual_start = NULL, 
			    completed_at = NULL 
			WHERE id = ?
		`).run(params.id);

		const updatedTournament = db
			.prepare('SELECT * FROM tournaments WHERE id = ?')
			.get(params.id) as Tournament;

		logAdminAction(
			locals.admin.id,
			'reset_tournament',
			'tournament',
			parseInt(params.id as string),
			{ 
				status: tournament.status, 
				matchCount: matchCount.count, 
				teamCount: teamCount.count 
			},
			{ 
				status: 'registration', 
				keepPlayers, 
				resetSeeds,
				playersRemoved: keepPlayers ? 0 : playerCount
			}
		);

		return json({
			success: true,
			message: `Tournament reset. Deleted ${matchCount.count} matches and ${teamCount.count} teams.${!keepPlayers ? ` Removed ${playerCount} players.` : ''}`,
			tournament: updatedTournament
		});
	} catch (error) {
		console.error('Error resetting tournament:', error);
		return json(
			{ error: error instanceof Error ? error.message : 'Failed to reset tournament' },
			{ status: 500 }
		);
	}
};
