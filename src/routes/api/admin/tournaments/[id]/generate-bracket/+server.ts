import { json, type RequestHandler } from '@sveltejs/kit';
import db, { type Tournament } from '$lib/server/db';
import { generateSingleElimBracket } from '$lib/server/brackets/singleElim';
import { generateDoubleElimBracket } from '$lib/server/brackets/doubleElim';
import { generateRoundRobinBracket } from '$lib/server/brackets/roundRobin';
import { generateSwissRound } from '$lib/server/brackets/swiss';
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

		if (tournament.status !== 'registration') {
			return json(
				{ error: 'Can only generate bracket for tournaments in registration status' },
				{ status: 400 }
			);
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

		// Delete existing matches and teams if regenerating
		if (regenerate) {
			db.prepare('DELETE FROM matches WHERE tournament_id = ?').run(params.id);
			deleteTeamsForTournament(parseInt(params.id as string));
		}

		// Check player count
		const playerCount = db
			.prepare('SELECT COUNT(*) as count FROM tournament_players WHERE tournament_id = ?')
			.get(params.id) as { count: number };

		if (playerCount.count < 2) {
			return json({ error: 'Need at least 2 players to generate a bracket' }, { status: 400 });
		}

		// Form teams
		const teams = formTeamsSnakeDraft({
			tournamentId: parseInt(params.id as string),
			teamSize: tournament.team_size,
			useSeeds
		});

		// Generate bracket based on format
		let matches;
		switch (tournament.format) {
			case 'single_elim':
				matches = generateSingleElimBracket(parseInt(params.id as string));
				break;
			case 'double_elim':
				matches = generateDoubleElimBracket(parseInt(params.id as string));
				break;
			case 'round_robin':
				matches = generateRoundRobinBracket(parseInt(params.id as string));
				break;
			case 'swiss':
				// Swiss generates one round at a time
				matches = generateSwissRound(parseInt(params.id as string), 1);
				break;
			default:
				return json({ error: `Unknown format: ${tournament.format}` }, { status: 400 });
		}

		// Update tournament status to in_progress
		db.prepare(
			"UPDATE tournaments SET status = 'in_progress', actual_start = CURRENT_TIMESTAMP WHERE id = ?"
		).run(params.id);

		logAdminAction(
			locals.admin.id,
			'generate_bracket',
			'tournament',
			parseInt(params.id as string),
			{ status: 'registration' },
			{ status: 'in_progress', teams: teams.length, matches: matches.length }
		);

		return json({
			success: true,
			teams,
			matches,
			message: `Generated bracket with ${teams.length} teams and ${matches.length} matches`
		});
	} catch (error) {
		console.error('Error generating bracket:', error);
		return json(
			{ error: error instanceof Error ? error.message : 'Failed to generate bracket' },
			{ status: 500 }
		);
	}
};
