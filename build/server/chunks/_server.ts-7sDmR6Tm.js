import { j as json } from './index-wpIsICWW.js';
import { d as db } from './index3-udmEhse4.js';
import { l as logAdminAction } from './auth-DzmVDZlz.js';
import 'better-sqlite3';
import 'url';
import 'path';
import 'bcrypt';

const GET = async ({ url }) => {
  const status = url.searchParams.get("status");
  const gameId = url.searchParams.get("game_id");
  let query = `
		SELECT 
			t.*,
			g.name as game_name,
			g.slug as game_slug,
			(SELECT COUNT(*) FROM tournament_players WHERE tournament_id = t.id) as player_count
		FROM tournaments t
		LEFT JOIN games g ON t.game_id = g.id
		WHERE 1=1
	`;
  const params = [];
  if (status) {
    query += " AND t.status = ?";
    params.push(status);
  }
  if (gameId) {
    query += " AND t.game_id = ?";
    params.push(parseInt(gameId));
  }
  query += " ORDER BY t.created_at DESC";
  const tournaments = db.prepare(query).all(...params);
  return json({ tournaments });
};
const POST = async ({ request, locals }) => {
  if (!locals.admin) {
    return json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const {
      name,
      game_id,
      format,
      team_size = 1,
      best_of = 1,
      max_players,
      description,
      rules,
      scheduled_start
    } = body;
    if (!name || !game_id || !format) {
      return json({ error: "Name, game_id, and format are required" }, { status: 400 });
    }
    const validFormats = ["single_elim", "double_elim", "round_robin", "swiss"];
    if (!validFormats.includes(format)) {
      return json({ error: "Invalid format" }, { status: 400 });
    }
    const stmt = db.prepare(`
			INSERT INTO tournaments (name, game_id, format, team_size, best_of, max_players, description, rules, scheduled_start)
			VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
		`);
    const result = stmt.run(
      name,
      game_id,
      format,
      team_size,
      best_of,
      max_players || null,
      description || null,
      rules || null,
      scheduled_start || null
    );
    const tournament = db.prepare("SELECT * FROM tournaments WHERE id = ?").get(result.lastInsertRowid);
    logAdminAction(locals.admin.id, "create_tournament", "tournament", tournament.id, null, tournament);
    return json({ tournament }, { status: 201 });
  } catch (error) {
    console.error("Error creating tournament:", error);
    return json({ error: "Failed to create tournament" }, { status: 500 });
  }
};

export { GET, POST };
//# sourceMappingURL=_server.ts-7sDmR6Tm.js.map
