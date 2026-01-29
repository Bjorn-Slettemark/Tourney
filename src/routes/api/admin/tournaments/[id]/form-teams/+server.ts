import { json, type RequestHandler } from '@sveltejs/kit';
import db, { type Tournament } from '$lib/server/db';
import { formTeamsSnakeDraft, deleteTeamsForTournament } from '$lib/server/teams';
import { logAdminAction } from '$lib/server/auth';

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
		const { useSeeds = false, regenerate = false } = body;

		// Check if teams already exist
		const existingTeams = db
			.prepare('SELECT COUNT(*) as count FROM teams WHERE tournament_id = ?')
			.get(params.id) as { count: number };

		if (existingTeams.count > 0 && !regenerate) {
			return json(
				{ error: 'Teams already exist. Set regenerate=true to recreate.' },
				{ status: 400 }
			);
		}

		// Delete existing teams if regenerating
		if (regenerate) {
			deleteTeamsForTournament(parseInt(params.id as string));
		}

		const teams = formTeamsSnakeDraft({
			tournamentId: parseInt(params.id as string),
			teamSize: tournament.team_size,
			useSeeds
		});

		logAdminAction(
			locals.admin.id,
			'form_teams',
			'tournament',
			parseInt(params.id as string),
			null,
			{ teams: teams.length }
		);

		return json({
			success: true,
			teams,
			message: `Formed ${teams.length} teams`
		});
	} catch (error) {
		console.error('Error forming teams:', error);
		return json(
			{ error: error instanceof Error ? error.message : 'Failed to form teams' },
			{ status: 500 }
		);
	}
};
