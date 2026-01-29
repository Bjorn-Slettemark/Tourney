import { d as db } from './index3-udmEhse4.js';
import 'better-sqlite3';
import 'url';
import 'path';

const load = async () => {
  const stations = db.prepare("SELECT * FROM stations ORDER BY name").all();
  const parsedStations = stations.map((station) => ({
    ...station,
    game_types_parsed: station.game_types ? JSON.parse(station.game_types) : []
  }));
  return { stations: parsedStations };
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 7;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-B5TicHvy.js')).default;
const server_id = "src/routes/admin/stations/+page.server.ts";
const imports = ["_app/immutable/nodes/7.B2yRVkeQ.js","_app/immutable/chunks/vqnPvj_a.js","_app/immutable/chunks/BH9TuDr0.js","_app/immutable/chunks/Bpi4DEAu.js","_app/immutable/chunks/Brl8q2vb.js","_app/immutable/chunks/BjhLotm6.js","_app/immutable/chunks/CICIIysf.js","_app/immutable/chunks/CeEdyoCY.js","_app/immutable/chunks/DP_xGdmM.js","_app/immutable/chunks/CyHuV0y_.js","_app/immutable/chunks/CZkiym1l.js","_app/immutable/chunks/xloSOOdD.js","_app/immutable/chunks/CmR8vOwf.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=7-BRjbuWdn.js.map
