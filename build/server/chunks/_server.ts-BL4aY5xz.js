import { j as json } from './index-wpIsICWW.js';
import { d as db } from './index3-udmEhse4.js';
import 'better-sqlite3';
import 'url';
import 'path';

const POST = async ({ params, request }) => {
  try {
    const { player_id } = await request.json();
    if (!player_id) {
      return json({ error: "Player ID is required" }, { status: 400 });
    }
    const tournament = db.prepare("SELECT * FROM tournaments WHERE id = ?").get(params.id);
    if (!tournament) {
      return json({ error: "Tournament not found" }, { status: 404 });
    }
    if (tournament.status !== "registration") {
      return json({ error: "Tournament is not accepting registrations" }, { status: 400 });
    }
    const player = db.prepare("SELECT * FROM players WHERE id = ?").get(player_id);
    if (!player) {
      return json({ error: "Player not found" }, { status: 404 });
    }
    const existing = db.prepare("SELECT * FROM tournament_players WHERE tournament_id = ? AND player_id = ?").get(params.id, player_id);
    if (existing) {
      return json({ error: "Player already registered for this tournament" }, { status: 400 });
    }
    if (tournament.max_players) {
      const count = db.prepare("SELECT COUNT(*) as count FROM tournament_players WHERE tournament_id = ?").get(params.id);
      if (count.count >= tournament.max_players) {
        return json({ error: "Tournament is full" }, { status: 400 });
      }
    }
    const stmt = db.prepare(
      "INSERT INTO tournament_players (tournament_id, player_id) VALUES (?, ?)"
    );
    stmt.run(params.id, player_id);
    return json({ success: true, message: "Successfully registered for tournament" });
  } catch (error) {
    console.error("Error signing up for tournament:", error);
    return json({ error: "Failed to sign up for tournament" }, { status: 500 });
  }
};
const DELETE = async ({ params, request }) => {
  try {
    const { player_id } = await request.json();
    if (!player_id) {
      return json({ error: "Player ID is required" }, { status: 400 });
    }
    const tournament = db.prepare("SELECT * FROM tournaments WHERE id = ?").get(params.id);
    if (!tournament) {
      return json({ error: "Tournament not found" }, { status: 404 });
    }
    if (tournament.status !== "registration") {
      return json({ error: "Cannot unregister from tournament that has started" }, { status: 400 });
    }
    db.prepare(
      "DELETE FROM tournament_players WHERE tournament_id = ? AND player_id = ?"
    ).run(params.id, player_id);
    return json({ success: true });
  } catch (error) {
    console.error("Error unregistering from tournament:", error);
    return json({ error: "Failed to unregister from tournament" }, { status: 500 });
  }
};

export { DELETE, POST };
//# sourceMappingURL=_server.ts-BL4aY5xz.js.map
