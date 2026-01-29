import { r as redirect } from './index-wpIsICWW.js';

const load = async ({ locals, url }) => {
  if (url.pathname === "/admin/login") {
    return { admin: null };
  }
  if (!locals.admin) {
    throw redirect(302, "/admin/login");
  }
  return {
    admin: locals.admin
  };
};

var _layout_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  load: load
});

const index = 2;
let component_cache;
const component = async () => component_cache ??= (await import('./_layout.svelte-Ca7VYQam.js')).default;
const server_id = "src/routes/admin/+layout.server.ts";
const imports = ["_app/immutable/nodes/2.BEeSL6iq.js","_app/immutable/chunks/vqnPvj_a.js","_app/immutable/chunks/BH9TuDr0.js","_app/immutable/chunks/DP_xGdmM.js","_app/immutable/chunks/Bpi4DEAu.js","_app/immutable/chunks/Brl8q2vb.js","_app/immutable/chunks/CICIIysf.js","_app/immutable/chunks/Cua9aEdS.js","_app/immutable/chunks/mwXBXhbu.js","_app/immutable/chunks/C_I8WcCG.js"];
const stylesheets = [];
const fonts = [];

export { component, fonts, imports, index, _layout_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=2-Fl2l0wll.js.map
