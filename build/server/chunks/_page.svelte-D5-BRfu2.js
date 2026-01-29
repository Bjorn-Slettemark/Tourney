import { ac as head, a7 as ensure_array_like, a8 as attr, aa as stringify } from './index2-Czpw-q62.js';
import { C as Card } from './Card-CapUmzTf.js';
import { S as StatusBadge } from './StatusBadge-TKLyxm3X.js';
import { f as escape_html } from './context-hBREqJvE.js';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    head("o4hasj", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>All Tournaments - Tournament Brackets</title>`);
      });
    });
    $$renderer2.push(`<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"><h1 class="text-3xl font-bold mb-6">All Tournaments</h1> `);
    if (data.tournaments && data.tournaments.length > 0) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"><!--[-->`);
      const each_array = ensure_array_like(data.tournaments);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let tournament = each_array[$$index];
        $$renderer2.push(`<a${attr("href", `/tournaments/${stringify(tournament.id)}`)}>`);
        Card($$renderer2, {
          class: "hover:ring-2 hover:ring-primary transition-all h-full",
          children: ($$renderer3) => {
            $$renderer3.push(`<div class="flex items-start justify-between mb-3"><h3 class="text-lg font-semibold">${escape_html(tournament.name)}</h3> `);
            StatusBadge($$renderer3, { status: tournament.status, size: "sm" });
            $$renderer3.push(`<!----></div> <p class="text-text-muted mb-2">${escape_html(tournament.game_name)}</p> <div class="text-sm text-text-muted space-y-1"><p>${escape_html(tournament.player_count)} players • ${escape_html(tournament.format.replace("_", " "))}</p> <p>Best of ${escape_html(tournament.best_of)}</p> `);
            if (tournament.scheduled_start) {
              $$renderer3.push("<!--[-->");
              $$renderer3.push(`<p>Scheduled: ${escape_html(new Date(tournament.scheduled_start).toLocaleString())}</p>`);
            } else {
              $$renderer3.push("<!--[!-->");
            }
            $$renderer3.push(`<!--]--></div>`);
          }
        });
        $$renderer2.push(`<!----></a>`);
      }
      $$renderer2.push(`<!--]--></div>`);
    } else {
      $$renderer2.push("<!--[!-->");
      Card($$renderer2, {
        class: "text-center py-12",
        children: ($$renderer3) => {
          $$renderer3.push(`<p class="text-xl text-text-muted">No tournaments found</p>`);
        }
      });
    }
    $$renderer2.push(`<!--]--></div>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte-D5-BRfu2.js.map
