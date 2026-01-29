import { j as json } from './index-wpIsICWW.js';
import { d as db } from './index3-udmEhse4.js';
import 'better-sqlite3';
import 'url';
import 'path';

const GET = async () => {
  const games = db.prepare("SELECT * FROM games ORDER BY name ASC").all();
  return json({ games });
};

export { GET };
//# sourceMappingURL=_server.ts-YZqVtXCr.js.map
