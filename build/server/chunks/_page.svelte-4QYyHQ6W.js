import { ac as head, a7 as ensure_array_like, a8 as attr, aa as stringify } from './index2-Czpw-q62.js';
import { C as Card } from './Card-CapUmzTf.js';
import { B as Button } from './Button-Bo4I0D6y.js';
import { S as StatusBadge } from './StatusBadge-TKLyxm3X.js';
import { f as escape_html } from './context-hBREqJvE.js';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    head("1k1bbzb", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Tournament Management - Admin</title>`);
      });
    });
    $$renderer2.push(`<div><div class="flex items-center justify-between mb-6"><h1 class="text-3xl font-bold">Tournaments</h1> <a href="/admin/tournaments/new">`);
    Button($$renderer2, {
      children: ($$renderer3) => {
        $$renderer3.push(`<!---->+ Create Tournament`);
      }
    });
    $$renderer2.push(`<!----></a></div> `);
    if (data.tournaments && data.tournaments.length > 0) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="space-y-4"><!--[-->`);
      const each_array = ensure_array_like(data.tournaments);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let tournament = each_array[$$index];
        Card($$renderer2, {
          class: "flex items-center justify-between",
          children: ($$renderer3) => {
            $$renderer3.push(`<div><div class="flex items-center gap-3"><h3 class="text-lg font-semibold">${escape_html(tournament.name)}</h3> `);
            StatusBadge($$renderer3, { status: tournament.status, size: "sm" });
            $$renderer3.push(`<!----></div> <div class="text-sm text-text-muted mt-1">${escape_html(tournament.game_name)} • ${escape_html(tournament.format.replace("_", " "))} • Best of
							${escape_html(tournament.best_of)}</div> <div class="text-sm text-text-muted">${escape_html(tournament.player_count)} players `);
            if (tournament.max_players) {
              $$renderer3.push("<!--[-->");
              $$renderer3.push(`/ ${escape_html(tournament.max_players)} max`);
            } else {
              $$renderer3.push("<!--[!-->");
            }
            $$renderer3.push(`<!--]--></div></div> <div class="flex items-center gap-2"><a${attr("href", `/admin/tournaments/${stringify(tournament.id)}`)}>`);
            Button($$renderer3, {
              variant: "secondary",
              size: "sm",
              children: ($$renderer4) => {
                $$renderer4.push(`<!---->Edit`);
              }
            });
            $$renderer3.push(`<!----></a> `);
            if (tournament.status === "in_progress" || tournament.status === "completed") {
              $$renderer3.push("<!--[-->");
              $$renderer3.push(`<a${attr("href", `/admin/tournaments/${stringify(tournament.id)}/bracket`)}>`);
              Button($$renderer3, {
                size: "sm",
                children: ($$renderer4) => {
                  $$renderer4.push(`<!---->Bracket`);
                }
              });
              $$renderer3.push(`<!----></a>`);
            } else {
              $$renderer3.push("<!--[!-->");
            }
            $$renderer3.push(`<!--]--> <a${attr("href", `/admin/tournaments/${stringify(tournament.id)}/players`)}>`);
            Button($$renderer3, {
              variant: "secondary",
              size: "sm",
              children: ($$renderer4) => {
                $$renderer4.push(`<!---->Players`);
              }
            });
            $$renderer3.push(`<!----></a></div>`);
          }
        });
      }
      $$renderer2.push(`<!--]--></div>`);
    } else {
      $$renderer2.push("<!--[!-->");
      Card($$renderer2, {
        class: "text-center py-12",
        children: ($$renderer3) => {
          $$renderer3.push(`<p class="text-text-muted mb-4">No tournaments created yet</p> <a href="/admin/tournaments/new">`);
          Button($$renderer3, {
            children: ($$renderer4) => {
              $$renderer4.push(`<!---->Create Your First Tournament`);
            }
          });
          $$renderer3.push(`<!----></a>`);
        }
      });
    }
    $$renderer2.push(`<!--]--></div>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte-4QYyHQ6W.js.map
