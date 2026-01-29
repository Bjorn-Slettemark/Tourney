import { j as json } from './index-wpIsICWW.js';
import { d as db } from './index3-udmEhse4.js';
import { l as logAdminAction } from './auth-DzmVDZlz.js';
import 'better-sqlite3';
import 'url';
import 'path';
import 'bcrypt';

const PUT = async ({ params, request, locals }) => {
  if (!locals.admin) {
    return json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const tournament = db.prepare("SELECT * FROM tournaments WHERE id = ?").get(params.id);
    if (!tournament) {
      return json({ error: "Tournament not found" }, { status: 404 });
    }
    const body = await request.json();
    const { playerSeeds, teamSeeds } = body;
    if (playerSeeds && Array.isArray(playerSeeds)) {
      const updateStmt = db.prepare(
        "UPDATE tournament_players SET seed = ? WHERE tournament_id = ? AND player_id = ?"
      );
      for (const { playerId, seed } of playerSeeds) {
        updateStmt.run(seed, params.id, playerId);
      }
    }
    if (teamSeeds && Array.isArray(teamSeeds)) {
      const updateStmt = db.prepare("UPDATE teams SET seed = ? WHERE id = ?");
      for (const { teamId, seed } of teamSeeds) {
        updateStmt.run(seed, teamId);
      }
    }
    logAdminAction(
      locals.admin.id,
      "update_seeds",
      "tournament",
      parseInt(params.id),
      null,
      { playerSeeds, teamSeeds }
    );
    return json({ success: true, message: "Seeds updated successfully" });
  } catch (error) {
    console.error("Error updating seeds:", error);
    return json(
      { error: error instanceof Error ? error.message : "Failed to update seeds" },
      { status: 500 }
    );
  }
};
const DELETE = async ({ params, locals }) => {
  if (!locals.admin) {
    return json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const tournament = db.prepare("SELECT * FROM tournaments WHERE id = ?").get(params.id);
    if (!tournament) {
      return json({ error: "Tournament not found" }, { status: 404 });
    }
    db.prepare("UPDATE tournament_players SET seed = NULL WHERE tournament_id = ?").run(params.id);
    db.prepare("UPDATE teams SET seed = NULL WHERE tournament_id = ?").run(params.id);
    logAdminAction(
      locals.admin.id,
      "clear_seeds",
      "tournament",
      parseInt(params.id),
      null,
      { cleared: true }
    );
    return json({ success: true, message: "All seeds cleared" });
  } catch (error) {
    console.error("Error clearing seeds:", error);
    return json(
      { error: error instanceof Error ? error.message : "Failed to clear seeds" },
      { status: 500 }
    );
  }
};

export { DELETE, PUT };
//# sourceMappingURL=_server.ts-hXhY79Qk.js.map
