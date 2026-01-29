import { d as db } from './index3-udmEhse4.js';
import 'better-sqlite3';
import 'url';
import 'path';

const load = async () => {
  const tournaments = db.prepare(
    `
		SELECT 
			t.*,
			g.name as game_name
		FROM tournaments t
		LEFT JOIN games g ON t.game_id = g.id
		WHERE t.status = 'in_progress'
		ORDER BY t.actual_start DESC
	`
  ).all();
  const matchesByTournament = {};
  for (const tournament of tournaments) {
    const t = tournament;
    const matches = db.prepare(
      `
			SELECT 
				m.*,
				t1.name as team1_name,
				t1.seed as team1_seed,
				t2.name as team2_name,
				t2.seed as team2_seed,
				tw.name as winner_name,
				s.name as station_name
			FROM matches m
			LEFT JOIN teams t1 ON m.team1_id = t1.id
			LEFT JOIN teams t2 ON m.team2_id = t2.id
			LEFT JOIN teams tw ON m.winner_id = tw.id
			LEFT JOIN stations s ON m.station_id = s.id
			WHERE m.tournament_id = ?
			ORDER BY m.round ASC, m.match_number ASC
		`
    ).all(t.id);
    matchesByTournament[t.id] = matches;
  }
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
		LIMIT 5
	`
  ).all();
  return {
    tournaments,
    matchesByTournament,
    upcomingTournaments
  };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
	__proto__: null,
	load: load
});

const index = 13;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-1HKvSoe2.js')).default;
const server_id = "src/routes/display/+page.server.ts";
const imports = ["_app/immutable/nodes/13.B0iw_B4t.js","_app/immutable/chunks/vqnPvj_a.js","_app/immutable/chunks/BH9TuDr0.js","_app/immutable/chunks/C_I8WcCG.js","_app/immutable/chunks/Bpi4DEAu.js","_app/immutable/chunks/Brl8q2vb.js","_app/immutable/chunks/BjhLotm6.js","_app/immutable/chunks/CICIIysf.js","_app/immutable/chunks/CSgz2Lyf.js","_app/immutable/chunks/CyHuV0y_.js","_app/immutable/chunks/z9YjRVv_.js"];
const stylesheets = ["_app/immutable/assets/SingleElimBracket.D3t39nC9.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=13-BLh3ElRo.js.map
