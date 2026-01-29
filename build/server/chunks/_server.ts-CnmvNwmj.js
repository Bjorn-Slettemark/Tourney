import { j as json } from './index-wpIsICWW.js';
import { d as db } from './index3-udmEhse4.js';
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
    const { keepPlayers = true, resetSeeds = true } = body;
    const matchCount = db.prepare("SELECT COUNT(*) as count FROM matches WHERE tournament_id = ?").get(params.id);
    db.prepare("DELETE FROM matches WHERE tournament_id = ?").run(params.id);
    db.prepare("UPDATE tournament_players SET team_id = NULL WHERE tournament_id = ?").run(params.id);
    if (resetSeeds) {
      db.prepare("UPDATE tournament_players SET seed = NULL WHERE tournament_id = ?").run(params.id);
    }
    const teamCount = db.prepare("SELECT COUNT(*) as count FROM teams WHERE tournament_id = ?").get(params.id);
    db.prepare("DELETE FROM teams WHERE tournament_id = ?").run(params.id);
    let playerCount = 0;
    if (!keepPlayers) {
      const count = db.prepare("SELECT COUNT(*) as count FROM tournament_players WHERE tournament_id = ?").get(params.id);
      playerCount = count.count;
      db.prepare("DELETE FROM tournament_players WHERE tournament_id = ?").run(params.id);
    }
    db.prepare(`
			UPDATE tournaments 
			SET status = 'registration', 
			    actual_start = NULL, 
			    completed_at = NULL 
			WHERE id = ?
		`).run(params.id);
    const updatedTournament = db.prepare("SELECT * FROM tournaments WHERE id = ?").get(params.id);
    logAdminAction(
      locals.admin.id,
      "reset_tournament",
      "tournament",
      parseInt(params.id),
      {
        status: tournament.status,
        matchCount: matchCount.count,
        teamCount: teamCount.count
      },
      {
        status: "registration",
        keepPlayers,
        resetSeeds,
        playersRemoved: keepPlayers ? 0 : playerCount
      }
    );
    return json({
      success: true,
      message: `Tournament reset. Deleted ${matchCount.count} matches and ${teamCount.count} teams.${!keepPlayers ? ` Removed ${playerCount} players.` : ""}`,
      tournament: updatedTournament
    });
  } catch (error) {
    console.error("Error resetting tournament:", error);
    return json(
      { error: error instanceof Error ? error.message : "Failed to reset tournament" },
      { status: 500 }
    );
  }
};

export { POST };
//# sourceMappingURL=_server.ts-CnmvNwmj.js.map
