import { d as db } from './index3-udmEhse4.js';
import 'better-sqlite3';
import 'url';
import 'path';

const load = async () => {
  const tournaments = db.prepare(
    `
		SELECT 
			t.*,
			g.name as game_name,
			g.slug as game_slug,
			(SELECT COUNT(*) FROM tournament_players WHERE tournament_id = t.id) as player_count
		FROM tournaments t
		LEFT JOIN games g ON t.game_id = g.id
		ORDER BY 
			CASE t.status 
				WHEN 'in_progress' THEN 1 
				WHEN 'registration' THEN 2 
				WHEN 'completed' THEN 3 
				ELSE 4 
			END,
			t.created_at DESC
	`
  ).all();
  return { tournaments };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
	__proto__: null,
	load: load
});

const index = 17;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-D5-BRfu2.js')).default;
const server_id = "src/routes/tournaments/+page.server.ts";
const imports = ["_app/immutable/nodes/17.qt7dt6e9.js","_app/immutable/chunks/vqnPvj_a.js","_app/immutable/chunks/BH9TuDr0.js","_app/immutable/chunks/Bpi4DEAu.js","_app/immutable/chunks/Brl8q2vb.js","_app/immutable/chunks/BjhLotm6.js","_app/immutable/chunks/CICIIysf.js","_app/immutable/chunks/CeEdyoCY.js","_app/immutable/chunks/DP_xGdmM.js","_app/immutable/chunks/CyHuV0y_.js","_app/immutable/chunks/z9YjRVv_.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=17-BNOF7xAe.js.map
