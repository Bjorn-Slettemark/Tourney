import { j as json } from './index-wpIsICWW.js';
import { d as db } from './index3-udmEhse4.js';
import { l as logAdminAction } from './auth-DzmVDZlz.js';
import 'better-sqlite3';
import 'url';
import 'path';
import 'bcrypt';

const GET = async ({ params }) => {
  const tournament = db.prepare(
    `
		SELECT 
			t.*,
			g.name as game_name,
			g.slug as game_slug,
			g.icon as game_icon,
			(SELECT COUNT(*) FROM tournament_players WHERE tournament_id = t.id) as player_count
		FROM tournaments t
		LEFT JOIN games g ON t.game_id = g.id
		WHERE t.id = ?
	`
  ).get(params.id);
  if (!tournament) {
    return json({ error: "Tournament not found" }, { status: 404 });
  }
  const players = db.prepare(
    `
		SELECT 
			tp.*,
			p.name as player_name,
			p.nickname as player_nickname,
			tm.name as team_name
		FROM tournament_players tp
		JOIN players p ON tp.player_id = p.id
		LEFT JOIN teams tm ON tp.team_id = tm.id
		WHERE tp.tournament_id = ?
		ORDER BY tp.seed ASC, tp.registered_at ASC
	`
  ).all(params.id);
  const teams = db.prepare(
    `
		SELECT 
			t.*,
			(SELECT GROUP_CONCAT(p.nickname, ', ') 
			 FROM team_members tm 
			 JOIN players p ON tm.player_id = p.id 
			 WHERE tm.team_id = t.id) as member_names
		FROM teams t
		WHERE t.tournament_id = ?
		ORDER BY t.seed ASC
	`
  ).all(params.id);
  return json({ tournament, players, teams });
};
const PUT = async ({ params, request, locals }) => {
  if (!locals.admin) {
    return json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const oldTournament = db.prepare("SELECT * FROM tournaments WHERE id = ?").get(params.id);
    if (!oldTournament) {
      return json({ error: "Tournament not found" }, { status: 404 });
    }
    const body = await request.json();
    const {
      name,
      game_id,
      format,
      status,
      team_size,
      best_of,
      max_players,
      description,
      rules,
      scheduled_start
    } = body;
    const updates = [];
    const values = [];
    if (name !== void 0) {
      updates.push("name = ?");
      values.push(name);
    }
    if (game_id !== void 0) {
      updates.push("game_id = ?");
      values.push(game_id);
    }
    if (format !== void 0) {
      updates.push("format = ?");
      values.push(format);
    }
    if (status !== void 0) {
      updates.push("status = ?");
      values.push(status);
      if (status === "in_progress" && !oldTournament.actual_start) {
        updates.push("actual_start = CURRENT_TIMESTAMP");
      }
      if (status === "completed") {
        updates.push("completed_at = CURRENT_TIMESTAMP");
      }
    }
    if (team_size !== void 0) {
      updates.push("team_size = ?");
      values.push(team_size);
    }
    if (best_of !== void 0) {
      updates.push("best_of = ?");
      values.push(best_of);
    }
    if (max_players !== void 0) {
      updates.push("max_players = ?");
      values.push(max_players);
    }
    if (description !== void 0) {
      updates.push("description = ?");
      values.push(description);
    }
    if (rules !== void 0) {
      updates.push("rules = ?");
      values.push(rules);
    }
    if (scheduled_start !== void 0) {
      updates.push("scheduled_start = ?");
      values.push(scheduled_start);
    }
    if (updates.length === 0) {
      return json({ error: "No fields to update" }, { status: 400 });
    }
    values.push(params.id);
    db.prepare(`UPDATE tournaments SET ${updates.join(", ")} WHERE id = ?`).run(...values);
    const tournament = db.prepare("SELECT * FROM tournaments WHERE id = ?").get(params.id);
    logAdminAction(
      locals.admin.id,
      "update_tournament",
      "tournament",
      tournament.id,
      oldTournament,
      tournament
    );
    return json({ tournament });
  } catch (error) {
    console.error("Error updating tournament:", error);
    return json({ error: "Failed to update tournament" }, { status: 500 });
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
    db.prepare("DELETE FROM tournaments WHERE id = ?").run(params.id);
    logAdminAction(
      locals.admin.id,
      "delete_tournament",
      "tournament",
      tournament.id,
      tournament,
      null
    );
    return json({ success: true });
  } catch (error) {
    console.error("Error deleting tournament:", error);
    return json({ error: "Failed to delete tournament" }, { status: 500 });
  }
};

export { DELETE, GET, PUT };
//# sourceMappingURL=_server.ts-HyzPbK3V.js.map
