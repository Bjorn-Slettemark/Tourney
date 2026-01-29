import { json } from "@sveltejs/kit";
import { d as db } from "../../../../chunks/index3.js";
const GET = async () => {
  const games = db.prepare("SELECT * FROM games ORDER BY name ASC").all();
  return json({ games });
};
export {
  GET
};
