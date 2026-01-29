import { d as db } from './index3-udmEhse4.js';
import 'better-sqlite3';
import 'url';
import 'path';

const load = async () => {
  const liveTournaments = db.prepare(
    `
		SELECT 
			t.*,
			g.name as game_name,
			(SELECT COUNT(*) FROM tournament_players WHERE tournament_id = t.id) as player_count
		FROM tournaments t
		LEFT JOIN games g ON t.game_id = g.id
		WHERE t.status = 'in_progress'
		ORDER BY t.actual_start DESC
	`
  ).all();
  const upcomingTournaments = db.prepare(
    `
		SELECT 
			t.*,
			g.name as game_name,
			(SELECT COUNT(*) FROM tournament_players WHERE tournament_id = t.id) as player_count
		FROM tournaments t
		LEFT JOIN games g ON t.game_id = g.id
		WHERE t.status = 'registration'
		ORDER BY t.scheduled_start ASC
	`
  ).all();
  const completedTournaments = db.prepare(
    `
		SELECT 
			t.*,
			g.name as game_name,
			(SELECT COUNT(*) FROM tournament_players WHERE tournament_id = t.id) as player_count,
			(SELECT tm.name FROM teams tm 
			 JOIN matches m ON m.winner_id = tm.id 
			 WHERE m.tournament_id = t.id AND m.next_match_id IS NULL 
			 LIMIT 1) as winner_name
		FROM tournaments t
		LEFT JOIN games g ON t.game_id = g.id
		WHERE t.status = 'completed'
		ORDER BY t.completed_at DESC
		LIMIT 6
	`
  ).all();
  return {
    liveTournaments,
    upcomingTournaments,
    completedTournaments
  };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
	__proto__: null,
	load: load
});

const index = 3;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-W1hPcDlw.js')).default;
const server_id = "src/routes/+page.server.ts";
const imports = ["_app/immutable/nodes/3.DHBCBn02.js","_app/immutable/chunks/vqnPvj_a.js","_app/immutable/chunks/BH9TuDr0.js","_app/immutable/chunks/Bpi4DEAu.js","_app/immutable/chunks/Brl8q2vb.js","_app/immutable/chunks/BjhLotm6.js","_app/immutable/chunks/CICIIysf.js","_app/immutable/chunks/CeEdyoCY.js","_app/immutable/chunks/DP_xGdmM.js","_app/immutable/chunks/CyHuV0y_.js","_app/immutable/chunks/z9YjRVv_.js","_app/immutable/chunks/CZkiym1l.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=3-CodTZW6R.js.map
