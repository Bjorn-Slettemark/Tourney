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
  const players = db.prepare(
    `
		SELECT 
			tp.*,
			p.name as player_name,
			p.nickname as player_nickname,
			tm.name as team_name
		FROM tournament_players tp
		JOIN players p ON tp.player_id = p.id
		LEFT JOIN teams tm ON tp.team_id = tm.id
		WHERE tp.tournament_id = ?
		ORDER BY tp.seed ASC, tp.registered_at ASC
	`
  ).all(params.id);
  const teams = db.prepare(
    `
		SELECT 
			t.*,
			(SELECT GROUP_CONCAT(p.nickname, ', ') 
			 FROM team_members tm 
			 JOIN players p ON tm.player_id = p.id 
			 WHERE tm.team_id = t.id) as member_names
		FROM teams t
		WHERE t.tournament_id = ?
		ORDER BY t.seed ASC
	`
  ).all(params.id);
  return { tournament, players, teams };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
	__proto__: null,
	load: load
});

const index = 12;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-BXoDaUK5.js')).default;
const server_id = "src/routes/admin/tournaments/[id]/players/+page.server.ts";
const imports = ["_app/immutable/nodes/12.C75Y0RZ8.js","_app/immutable/chunks/vqnPvj_a.js","_app/immutable/chunks/BH9TuDr0.js","_app/immutable/chunks/Bpi4DEAu.js","_app/immutable/chunks/Brl8q2vb.js","_app/immutable/chunks/BjhLotm6.js","_app/immutable/chunks/CICIIysf.js","_app/immutable/chunks/CeEdyoCY.js","_app/immutable/chunks/DP_xGdmM.js","_app/immutable/chunks/CyHuV0y_.js","_app/immutable/chunks/CZkiym1l.js","_app/immutable/chunks/xloSOOdD.js","_app/immutable/chunks/CmR8vOwf.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=12-Due8AG4v.js.map
