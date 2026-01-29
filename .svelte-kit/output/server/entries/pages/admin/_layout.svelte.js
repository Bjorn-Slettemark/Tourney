import { Z as store_get, _ as ensure_array_like, $ as attr, a0 as attr_class, a1 as stringify, a2 as unsubscribe_stores } from "../../../chunks/index2.js";
import { p as page } from "../../../chunks/stores.js";
import "@sveltejs/kit/internal";
import "../../../chunks/exports.js";
import "../../../chunks/utils.js";
import "@sveltejs/kit/internal/server";
import "../../../chunks/state.svelte.js";
import { e as escape_html } from "../../../chunks/context.js";
function _layout($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    var $$store_subs;
    let { children } = $$props;
    const isLoginPage = store_get($$store_subs ??= {}, "$page", page).url.pathname === "/admin/login";
    const adminNavLinks = [
      { href: "/admin", label: "Dashboard", exact: true },
      { href: "/admin/tournaments", label: "Tournaments" },
      { href: "/admin/players", label: "Players" },
      { href: "/admin/stations", label: "Stations" }
    ];
    function isActive(href, exact = false) {
      if (exact) {
        return store_get($$store_subs ??= {}, "$page", page).url.pathname === href;
      }
      return store_get($$store_subs ??= {}, "$page", page).url.pathname.startsWith(href);
    }
    if (isLoginPage) {
      $$renderer2.push("<!--[-->");
      children($$renderer2);
      $$renderer2.push(`<!---->`);
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<div class="min-h-screen flex"><aside class="w-64 bg-surface border-r border-slate-700 flex flex-col"><div class="p-4 border-b border-slate-700"><a href="/" class="flex items-center gap-2 text-text-muted hover:text-text-primary"><span>←</span> <span class="text-sm">Back to Site</span></a> <h1 class="mt-3 text-xl font-bold">Admin Panel</h1></div> <nav class="flex-1 p-4"><ul class="space-y-1"><!--[-->`);
      const each_array = ensure_array_like(adminNavLinks);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let link = each_array[$$index];
        $$renderer2.push(`<li><a${attr("href", link.href)}${attr_class(`block px-4 py-2 rounded-lg transition-colors ${stringify(isActive(link.href, link.exact) ? "bg-primary text-white" : "text-text-muted hover:text-text-primary hover:bg-slate-700")}`)}>${escape_html(link.label)}</a></li>`);
      }
      $$renderer2.push(`<!--]--></ul></nav> <div class="p-4 border-t border-slate-700"><button class="w-full px-4 py-2 text-left rounded-lg text-red-400 hover:bg-red-900/20 transition-colors">Logout</button></div></aside> <main class="flex-1 p-6 overflow-auto">`);
      children($$renderer2);
      $$renderer2.push(`<!----></main></div>`);
    }
    $$renderer2.push(`<!--]-->`);
    if ($$store_subs) unsubscribe_stores($$store_subs);
  });
}
export {
  _layout as default
};
