import { d as db } from './index3-udmEhse4.js';
import 'better-sqlite3';
import 'url';
import 'path';

const load = async () => {
  const activeTournaments = db.prepare("SELECT COUNT(*) as count FROM tournaments WHERE status = 'in_progress'").get();
  const totalPlayers = db.prepare("SELECT COUNT(*) as count FROM players").get();
  const matchesToday = db.prepare(
    "SELECT COUNT(*) as count FROM matches WHERE date(scheduled_time) = date('now') OR date(updated_at) = date('now')"
  ).get();
  const availableStations = db.prepare("SELECT COUNT(*) as count FROM stations WHERE is_available = 1").get();
  const liveTournaments = db.prepare(
    `
		SELECT t.*, g.name as game_name 
		FROM tournaments t 
		LEFT JOIN games g ON t.game_id = g.id 
		WHERE t.status = 'in_progress'
		ORDER BY t.actual_start DESC
		LIMIT 5
	`
  ).all();
  const recentActivity = db.prepare(
    `
		SELECT al.*, a.username as admin_username
		FROM admin_log al
		LEFT JOIN admins a ON al.admin_id = a.id
		ORDER BY al.created_at DESC
		LIMIT 10
	`
  ).all();
  return {
    stats: {
      activeTournaments: activeTournaments.count,
      totalPlayers: totalPlayers.count,
      matchesToday: matchesToday.count,
      availableStations: availableStations.count
    },
    liveTournaments,
    recentActivity
  };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 4;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-Dj5NVjDv.js')).default;
const server_id = "src/routes/admin/+page.server.ts";
const imports = ["_app/immutable/nodes/4.CFQNU0DC.js","_app/immutable/chunks/vqnPvj_a.js","_app/immutable/chunks/BH9TuDr0.js","_app/immutable/chunks/Bpi4DEAu.js","_app/immutable/chunks/Brl8q2vb.js","_app/immutable/chunks/BjhLotm6.js","_app/immutable/chunks/CICIIysf.js","_app/immutable/chunks/CeEdyoCY.js","_app/immutable/chunks/DP_xGdmM.js","_app/immutable/chunks/CyHuV0y_.js","_app/immutable/chunks/z9YjRVv_.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=4-CElzsqHT.js.map
