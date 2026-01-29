import { j as json } from './index-wpIsICWW.js';
import { d as db } from './index3-udmEhse4.js';
import { l as logAdminAction } from './auth-DzmVDZlz.js';
import 'better-sqlite3';
import 'url';
import 'path';
import 'bcrypt';

const GET = async ({ params }) => {
  const station = db.prepare("SELECT * FROM stations WHERE id = ?").get(params.id);
  if (!station) {
    return json({ error: "Station not found" }, { status: 404 });
  }
  return json({
    station: {
      ...station,
      game_types_parsed: station.game_types ? JSON.parse(station.game_types) : []
    }
  });
};
const PUT = async ({ params, request, locals }) => {
  if (!locals.admin) {
    return json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const station = db.prepare("SELECT * FROM stations WHERE id = ?").get(params.id);
    if (!station) {
      return json({ error: "Station not found" }, { status: 404 });
    }
    const body = await request.json();
    const { name, location, game_types, is_available } = body;
    const updates = [];
    const values = [];
    if (name !== void 0) {
      updates.push("name = ?");
      values.push(name);
    }
    if (location !== void 0) {
      updates.push("location = ?");
      values.push(location);
    }
    if (game_types !== void 0) {
      updates.push("game_types = ?");
      values.push(Array.isArray(game_types) ? JSON.stringify(game_types) : game_types);
    }
    if (is_available !== void 0) {
      updates.push("is_available = ?");
      values.push(is_available ? 1 : 0);
    }
    if (updates.length === 0) {
      return json({ error: "No fields to update" }, { status: 400 });
    }
    values.push(params.id);
    db.prepare(`UPDATE stations SET ${updates.join(", ")} WHERE id = ?`).run(...values);
    const updatedStation = db.prepare("SELECT * FROM stations WHERE id = ?").get(params.id);
    logAdminAction(locals.admin.id, "update_station", "station", updatedStation.id, station, updatedStation);
    return json({
      station: {
        ...updatedStation,
        game_types_parsed: updatedStation.game_types ? JSON.parse(updatedStation.game_types) : []
      }
    });
  } catch (error) {
    console.error("Error updating station:", error);
    return json({ error: "Failed to update station" }, { status: 500 });
  }
};
const DELETE = async ({ params, locals }) => {
  if (!locals.admin) {
    return json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const station = db.prepare("SELECT * FROM stations WHERE id = ?").get(params.id);
    if (!station) {
      return json({ error: "Station not found" }, { status: 404 });
    }
    const activeMatches = db.prepare("SELECT COUNT(*) as count FROM matches WHERE station_id = ? AND status != 'completed'").get(params.id);
    if (activeMatches.count > 0) {
      return json(
        { error: "Cannot delete station with active matches assigned" },
        { status: 400 }
      );
    }
    db.prepare("UPDATE matches SET station_id = NULL WHERE station_id = ?").run(params.id);
    db.prepare("DELETE FROM stations WHERE id = ?").run(params.id);
    logAdminAction(locals.admin.id, "delete_station", "station", station.id, station, null);
    return json({ success: true });
  } catch (error) {
    console.error("Error deleting station:", error);
    return json({ error: "Failed to delete station" }, { status: 500 });
  }
};

export { DELETE, GET, PUT };
//# sourceMappingURL=_server.ts-BSC_Aq_F.js.map
