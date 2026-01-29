import { d as db } from './index3-udmEhse4.js';
import 'better-sqlite3';
import 'url';
import 'path';

const load = async ({ params }) => {
  const tournament = db.prepare(
    `
		SELECT 
			t.*,
			g.name as game_name,
			(SELECT COUNT(*) FROM tournament_players WHERE tournament_id = t.id) as player_count
		FROM tournaments t
		LEFT JOIN games g ON t.game_id = g.id
		WHERE t.id = ?
	`
  ).get(params.id);
  const games = db.prepare("SELECT * FROM games ORDER BY name").all();
  return { tournament, games };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
	__proto__: null,
	load: load
});

const index = 10;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-BUs1xK0f.js')).default;
const server_id = "src/routes/admin/tournaments/[id]/+page.server.ts";
const imports = ["_app/immutable/nodes/10.CoNyuaY3.js","_app/immutable/chunks/vqnPvj_a.js","_app/immutable/chunks/BH9TuDr0.js","_app/immutable/chunks/Bpi4DEAu.js","_app/immutable/chunks/BjhLotm6.js","_app/immutable/chunks/CICIIysf.js","_app/immutable/chunks/xloSOOdD.js","_app/immutable/chunks/CyHuV0y_.js","_app/immutable/chunks/mwXBXhbu.js","_app/immutable/chunks/C_I8WcCG.js","_app/immutable/chunks/CeEdyoCY.js","_app/immutable/chunks/DP_xGdmM.js","_app/immutable/chunks/CZkiym1l.js","_app/immutable/chunks/DX7fPWnT.js","_app/immutable/chunks/CmR8vOwf.js","_app/immutable/chunks/z9YjRVv_.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=10-D9VfsADQ.js.map
