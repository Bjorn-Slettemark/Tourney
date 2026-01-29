import { d as db } from './index3-udmEhse4.js';
import 'better-sqlite3';
import 'url';
import 'path';

const load = async ({ params }) => {
  const tournament = db.prepare(
    `
		SELECT 
			t.*,
			g.name as game_name
		FROM tournaments t
		LEFT JOIN games g ON t.game_id = g.id
		WHERE t.id = ?
	`
  ).get(params.id);
  const matches = db.prepare(
    `
		SELECT 
			m.*,
			t1.name as team1_name,
			t1.seed as team1_seed,
			t2.name as team2_name,
			t2.seed as team2_seed,
			tw.name as winner_name,
			s.name as station_name,
			s.location as station_location
		FROM matches m
		LEFT JOIN teams t1 ON m.team1_id = t1.id
		LEFT JOIN teams t2 ON m.team2_id = t2.id
		LEFT JOIN teams tw ON m.winner_id = tw.id
		LEFT JOIN stations s ON m.station_id = s.id
		WHERE m.tournament_id = ?
		ORDER BY m.round ASC, m.match_number ASC
	`
  ).all(params.id);
  return { tournament, matches };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
	__proto__: null,
	load: load
});

const index = 11;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-vQKhgrlb.js')).default;
const server_id = "src/routes/admin/tournaments/[id]/bracket/+page.server.ts";
const imports = ["_app/immutable/nodes/11.CpAUNkwM.js","_app/immutable/chunks/vqnPvj_a.js","_app/immutable/chunks/BH9TuDr0.js","_app/immutable/chunks/Bpi4DEAu.js","_app/immutable/chunks/Brl8q2vb.js","_app/immutable/chunks/BjhLotm6.js","_app/immutable/chunks/CICIIysf.js","_app/immutable/chunks/CeEdyoCY.js","_app/immutable/chunks/DP_xGdmM.js","_app/immutable/chunks/CyHuV0y_.js","_app/immutable/chunks/CZkiym1l.js","_app/immutable/chunks/z9YjRVv_.js","_app/immutable/chunks/CSgz2Lyf.js","_app/immutable/chunks/CmR8vOwf.js","_app/immutable/chunks/DX7fPWnT.js"];
const stylesheets = ["_app/immutable/assets/SingleElimBracket.D3t39nC9.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=11-mJ6ieZVh.js.map
