import { a6 as store_get, a7 as ensure_array_like, a8 as attr, a9 as attr_class, aa as stringify, ab as unsubscribe_stores } from './index2-Czpw-q62.js';
import { p as page } from './stores-C2yiFTfL.js';
import './exports-CA5lG8jS.js';
import './state.svelte-d4oL03t4.js';
import { f as escape_html } from './context-hBREqJvE.js';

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

export { _layout as default };
//# sourceMappingURL=_layout.svelte-Ca7VYQam.js.map
