import * as server from '../entries/pages/admin/tournaments/_id_/_page.server.ts.js';

export const index = 10;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/admin/tournaments/_id_/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/admin/tournaments/[id]/+page.server.ts";
export const imports = ["_app/immutable/nodes/10.CoNyuaY3.js","_app/immutable/chunks/vqnPvj_a.js","_app/immutable/chunks/BH9TuDr0.js","_app/immutable/chunks/Bpi4DEAu.js","_app/immutable/chunks/BjhLotm6.js","_app/immutable/chunks/CICIIysf.js","_app/immutable/chunks/xloSOOdD.js","_app/immutable/chunks/CyHuV0y_.js","_app/immutable/chunks/mwXBXhbu.js","_app/immutable/chunks/C_I8WcCG.js","_app/immutable/chunks/CeEdyoCY.js","_app/immutable/chunks/DP_xGdmM.js","_app/immutable/chunks/CZkiym1l.js","_app/immutable/chunks/DX7fPWnT.js","_app/immutable/chunks/CmR8vOwf.js","_app/immutable/chunks/z9YjRVv_.js"];
export const stylesheets = [];
export const fonts = [];
