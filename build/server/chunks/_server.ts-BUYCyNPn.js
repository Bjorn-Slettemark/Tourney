import { j as json } from './index-wpIsICWW.js';
import { d as db } from './index3-udmEhse4.js';
import 'better-sqlite3';
import 'url';
import 'path';

const GET = async ({ params }) => {
  const matches = db.prepare(
    `
		SELECT 
			m.*,
			t1.name as team1_name,
			t2.name as team2_name,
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
  const matchesByRound = {};
  for (const match of matches) {
    const m = match;
    if (!matchesByRound[m.round]) {
      matchesByRound[m.round] = [];
    }
    matchesByRound[m.round].push(match);
  }
  return json({ matches, matchesByRound });
};

export { GET };
//# sourceMappingURL=_server.ts-BUYCyNPn.js.map
