import { d as db } from "../../../../chunks/index3.js";
const load = async () => {
  const stations = db.prepare("SELECT * FROM stations ORDER BY name").all();
  const parsedStations = stations.map((station) => ({
    ...station,
    game_types_parsed: station.game_types ? JSON.parse(station.game_types) : []
  }));
  return { stations: parsedStations };
};
export {
  load
};
