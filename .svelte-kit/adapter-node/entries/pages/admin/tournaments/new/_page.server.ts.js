import { d as db } from "../../../../../chunks/index3.js";
const load = async () => {
  const games = db.prepare("SELECT * FROM games ORDER BY name").all();
  return { games };
};
export {
  load
};
