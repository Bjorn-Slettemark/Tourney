import * as server from '../entries/pages/admin/_layout.server.ts.js';

export const index = 2;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/admin/_layout.svelte.js')).default;
export { server };
export const server_id = "src/routes/admin/+layout.server.ts";
export const imports = ["_app/immutable/nodes/2.BEeSL6iq.js","_app/immutable/chunks/vqnPvj_a.js","_app/immutable/chunks/BH9TuDr0.js","_app/immutable/chunks/DP_xGdmM.js","_app/immutable/chunks/Bpi4DEAu.js","_app/immutable/chunks/Brl8q2vb.js","_app/immutable/chunks/CICIIysf.js","_app/immutable/chunks/Cua9aEdS.js","_app/immutable/chunks/mwXBXhbu.js","_app/immutable/chunks/C_I8WcCG.js"];
export const stylesheets = [];
export const fonts = [];
