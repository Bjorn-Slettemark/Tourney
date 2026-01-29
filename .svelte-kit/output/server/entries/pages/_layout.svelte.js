import { Z as store_get, _ as ensure_array_like, $ as attr, a0 as attr_class, a1 as stringify, a2 as unsubscribe_stores } from "../../chunks/index2.js";
import { p as page } from "../../chunks/stores.js";
import { e as escape_html } from "../../chunks/context.js";
function _layout($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    var $$store_subs;
    let { children } = $$props;
    const navLinks = [
      { href: "/", label: "Home" },
      { href: "/tournaments", label: "Tournaments" },
      { href: "/signup", label: "Sign Up" },
      { href: "/schedule", label: "My Schedule" }
    ];
    const isDisplayPage = store_get($$store_subs ??= {}, "$page", page).url.pathname === "/display";
    if (isDisplayPage) {
      $$renderer2.push("<!--[-->");
      children($$renderer2);
      $$renderer2.push(`<!---->`);
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<div class="min-h-screen flex flex-col"><header class="bg-surface border-b border-slate-700"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="flex items-center justify-between h-16"><a href="/" class="flex items-center gap-2"><span class="text-2xl">🎮</span> <span class="font-bold text-lg hidden sm:inline">Tournament Brackets</span></a> <nav class="flex items-center gap-1 sm:gap-2"><!--[-->`);
      const each_array = ensure_array_like(navLinks);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let link = each_array[$$index];
        $$renderer2.push(`<a${attr("href", link.href)}${attr_class(`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${stringify(store_get($$store_subs ??= {}, "$page", page).url.pathname === link.href ? "bg-primary text-white" : "text-text-muted hover:text-text-primary hover:bg-slate-700")}`)}>${escape_html(link.label)}</a>`);
      }
      $$renderer2.push(`<!--]--> <a href="/admin" class="ml-2 px-3 py-2 rounded-lg text-sm font-medium border border-slate-600 text-text-muted hover:text-text-primary hover:bg-slate-700 transition-colors">Admin</a></nav></div></div></header> <main class="flex-1">`);
      children($$renderer2);
      $$renderer2.push(`<!----></main> <footer class="bg-surface border-t border-slate-700 py-4"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-text-muted text-sm">Tournament Bracket System - Local LAN Events</div></footer></div>`);
    }
    $$renderer2.push(`<!--]-->`);
    if ($$store_subs) unsubscribe_stores($$store_subs);
  });
}
export {
  _layout as default
};
