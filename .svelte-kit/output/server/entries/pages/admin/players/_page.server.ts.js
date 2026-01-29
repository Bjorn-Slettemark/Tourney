import { d as db } from "../../../../chunks/index3.js";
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
export {
  load
};
