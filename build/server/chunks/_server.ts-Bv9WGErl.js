import { j as json } from './index-wpIsICWW.js';
import { d as db } from './index3-udmEhse4.js';
import { d as deleteTeamsForTournament, f as formTeamsSnakeDraft } from './teams-CSGItPEz.js';
import { l as logAdminAction } from './auth-DzmVDZlz.js';
import 'better-sqlite3';
import 'url';
import 'path';
import 'bcrypt';

const POST = async ({ params, request, locals }) => {
  if (!locals.admin) {
    return json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const tournament = db.prepare("SELECT * FROM tournaments WHERE id = ?").get(params.id);
    if (!tournament) {
      return json({ error: "Tournament not found" }, { status: 404 });
    }
    const body = await request.json().catch(() => ({}));
    const { useSeeds = false, regenerate = false } = body;
    const existingTeams = db.prepare("SELECT COUNT(*) as count FROM teams WHERE tournament_id = ?").get(params.id);
    if (existingTeams.count > 0 && !regenerate) {
      return json(
        { error: "Teams already exist. Set regenerate=true to recreate." },
        { status: 400 }
      );
    }
    if (regenerate) {
      deleteTeamsForTournament(parseInt(params.id));
    }
    const teams = formTeamsSnakeDraft({
      tournamentId: parseInt(params.id),
      teamSize: tournament.team_size,
      useSeeds
    });
    logAdminAction(
      locals.admin.id,
      "form_teams",
      "tournament",
      parseInt(params.id),
      null,
      { teams: teams.length }
    );
    return json({
      success: true,
      teams,
      message: `Formed ${teams.length} teams`
    });
  } catch (error) {
    console.error("Error forming teams:", error);
    return json(
      { error: error instanceof Error ? error.message : "Failed to form teams" },
      { status: 500 }
    );
  }
};

export { POST };
//# sourceMappingURL=_server.ts-Bv9WGErl.js.map
