import { j as json } from './index-wpIsICWW.js';
import { d as db } from './index3-udmEhse4.js';
import { l as logAdminAction } from './auth-DzmVDZlz.js';
import 'better-sqlite3';
import 'url';
import 'path';
import 'bcrypt';

const GET = async ({ url }) => {
  const available = url.searchParams.get("available");
  const gameType = url.searchParams.get("game_type");
  let query = "SELECT * FROM stations WHERE 1=1";
  const params = [];
  if (available === "true") {
    query += " AND is_available = 1";
  }
  if (gameType) {
    query += " AND game_types LIKE ?";
    params.push(`%"${gameType}"%`);
  }
  query += " ORDER BY name ASC";
  const stations = db.prepare(query).all(...params);
  const parsedStations = stations.map((s) => {
    const station = s;
    return {
      ...station,
      game_types_parsed: station.game_types ? JSON.parse(station.game_types) : []
    };
  });
  return json({ stations: parsedStations });
};
const POST = async ({ request, locals }) => {
  if (!locals.admin) {
    return json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const { name, location, game_types } = await request.json();
    if (!name) {
      return json({ error: "Name is required" }, { status: 400 });
    }
    const gameTypesJson = game_types ? JSON.stringify(game_types) : null;
    const stmt = db.prepare(
      "INSERT INTO stations (name, location, game_types) VALUES (?, ?, ?)"
    );
    const result = stmt.run(name, location || null, gameTypesJson);
    const station = db.prepare("SELECT * FROM stations WHERE id = ?").get(result.lastInsertRowid);
    logAdminAction(locals.admin.id, "create_station", "station", station.id, null, station);
    return json({ station }, { status: 201 });
  } catch (error) {
    console.error("Error creating station:", error);
    return json({ error: "Failed to create station" }, { status: 500 });
  }
};

export { GET, POST };
//# sourceMappingURL=_server.ts-CxxFI1UN.js.map
