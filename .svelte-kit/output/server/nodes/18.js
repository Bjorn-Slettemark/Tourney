import * as server from '../entries/pages/tournaments/_id_/_page.server.ts.js';

export const index = 18;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/tournaments/_id_/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/tournaments/[id]/+page.server.ts";
export const imports = ["_app/immutable/nodes/18.CDwnlVKM.js","_app/immutable/chunks/vqnPvj_a.js","_app/immutable/chunks/BH9TuDr0.js","_app/immutable/chunks/Bpi4DEAu.js","_app/immutable/chunks/Brl8q2vb.js","_app/immutable/chunks/BjhLotm6.js","_app/immutable/chunks/CeEdyoCY.js","_app/immutable/chunks/DP_xGdmM.js","_app/immutable/chunks/CICIIysf.js","_app/immutable/chunks/CyHuV0y_.js","_app/immutable/chunks/z9YjRVv_.js","_app/immutable/chunks/CSgz2Lyf.js"];
export const stylesheets = ["_app/immutable/assets/SingleElimBracket.D3t39nC9.css"];
export const fonts = [];
