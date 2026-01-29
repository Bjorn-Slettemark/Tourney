import { d as db } from './index3-udmEhse4.js';
import 'better-sqlite3';
import 'url';
import 'path';

const load = async () => {
  const players = db.prepare(
    `
		SELECT 
			p.*,
			(SELECT COUNT(*) FROM tournament_players WHERE player_id = p.id) as tournament_count
		FROM players p
		ORDER BY p.created_at DESC
	`
  ).all();
  return { players };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
	__proto__: null,
	load: load
});

const index = 6;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-BnTYOhwS.js')).default;
const server_id = "src/routes/admin/players/+page.server.ts";
const imports = ["_app/immutable/nodes/6.BG0aqjRH.js","_app/immutable/chunks/vqnPvj_a.js","_app/immutable/chunks/BH9TuDr0.js","_app/immutable/chunks/Bpi4DEAu.js","_app/immutable/chunks/Brl8q2vb.js","_app/immutable/chunks/BjhLotm6.js","_app/immutable/chunks/CeEdyoCY.js","_app/immutable/chunks/DP_xGdmM.js","_app/immutable/chunks/CICIIysf.js","_app/immutable/chunks/CyHuV0y_.js","_app/immutable/chunks/xloSOOdD.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=6-m90KCpB-.js.map
