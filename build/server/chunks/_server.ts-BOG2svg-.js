import { j as json } from './index-wpIsICWW.js';
import { d as db } from './index3-udmEhse4.js';
import 'better-sqlite3';
import 'url';
import 'path';

const GET = async ({ url }) => {
  const search = url.searchParams.get("search");
  let query = "SELECT * FROM players";
  const params = [];
  if (search) {
    query += " WHERE name LIKE ? OR nickname LIKE ?";
    params.push(`%${search}%`, `%${search}%`);
  }
  query += " ORDER BY created_at DESC";
  const players = db.prepare(query).all(...params);
  return json({ players });
};
const POST = async ({ request }) => {
  try {
    const { name, nickname } = await request.json();
    if (!name || !nickname) {
      return json({ error: "Name and nickname are required" }, { status: 400 });
    }
    const existing = db.prepare("SELECT * FROM players WHERE name = ? AND nickname = ?").get(name, nickname);
    if (existing) {
      return json({ player: existing, existing: true });
    }
    const stmt = db.prepare("INSERT INTO players (name, nickname) VALUES (?, ?)");
    const result = stmt.run(name, nickname);
    const player = db.prepare("SELECT * FROM players WHERE id = ?").get(result.lastInsertRowid);
    return json({ player, existing: false }, { status: 201 });
  } catch (error) {
    console.error("Error creating player:", error);
    return json({ error: "Failed to create player" }, { status: 500 });
  }
};

export { GET, POST };
//# sourceMappingURL=_server.ts-BOG2svg-.js.map
