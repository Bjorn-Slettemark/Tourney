import { ac as head, a7 as ensure_array_like } from './index2-Czpw-q62.js';
import { C as Card } from './Card-CapUmzTf.js';
import { S as StatusBadge } from './StatusBadge-TKLyxm3X.js';
import { S as SingleElimBracket } from './SingleElimBracket-Df-_IjBN.js';
import { f as escape_html } from './context-hBREqJvE.js';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    head("15k7gvf", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>${escape_html(data.tournament?.name || "Tournament")} - Tournament Brackets</title>`);
      });
    });
    $$renderer2.push(`<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">`);
    if (data.tournament) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="mb-8"><div class="flex items-center gap-4 mb-2"><h1 class="text-3xl font-bold">${escape_html(data.tournament.name)}</h1> `);
      StatusBadge($$renderer2, { status: data.tournament.status });
      $$renderer2.push(`<!----></div> <div class="text-text-muted"><span>${escape_html(data.tournament.game_name)}</span> <span class="mx-2">•</span> <span>${escape_html(data.tournament.format.replace("_", " "))}</span> <span class="mx-2">•</span> <span>Best of ${escape_html(data.tournament.best_of)}</span> <span class="mx-2">•</span> <span>${escape_html(data.tournament.player_count)} players</span></div> `);
      if (data.tournament.description) {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<p class="mt-4 text-text-muted">${escape_html(data.tournament.description)}</p>`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]--></div> `);
      if (data.matches && data.matches.length > 0) {
        $$renderer2.push("<!--[-->");
        Card($$renderer2, {
          padding: "lg",
          class: "mb-8",
          children: ($$renderer3) => {
            $$renderer3.push(`<h2 class="text-xl font-semibold mb-4">Bracket</h2> `);
            SingleElimBracket($$renderer3, { matches: data.matches, showStations: true });
            $$renderer3.push(`<!---->`);
          }
        });
      } else {
        $$renderer2.push("<!--[!-->");
        if (data.tournament.status === "registration") {
          $$renderer2.push("<!--[-->");
          Card($$renderer2, {
            class: "text-center py-12 mb-8",
            children: ($$renderer3) => {
              $$renderer3.push(`<p class="text-xl text-text-muted mb-4">Tournament is in registration</p> <p class="text-text-muted">Bracket will be generated when the tournament starts</p> <a href="/signup" class="text-primary hover:underline mt-4 inline-block">Sign up now →</a>`);
            }
          });
        } else {
          $$renderer2.push("<!--[!-->");
          Card($$renderer2, {
            class: "text-center py-12 mb-8",
            children: ($$renderer3) => {
              $$renderer3.push(`<p class="text-text-muted">No bracket available</p>`);
            }
          });
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!--]--> `);
      if (data.players && data.players.length > 0) {
        $$renderer2.push("<!--[-->");
        Card($$renderer2, {
          children: ($$renderer3) => {
            $$renderer3.push(`<h2 class="text-xl font-semibold mb-4">Players (${escape_html(data.players.length)})</h2> <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2"><!--[-->`);
            const each_array = ensure_array_like(data.players);
            for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
              let player = each_array[$$index];
              $$renderer3.push(`<div class="bg-background rounded-lg px-3 py-2"><div class="font-medium">${escape_html(player.player_nickname)}</div> `);
              if (player.team_name) {
                $$renderer3.push("<!--[-->");
                $$renderer3.push(`<div class="text-sm text-text-muted">${escape_html(player.team_name)}</div>`);
              } else {
                $$renderer3.push("<!--[!-->");
              }
              $$renderer3.push(`<!--]--></div>`);
            }
            $$renderer3.push(`<!--]--></div>`);
          }
        });
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]-->`);
    } else {
      $$renderer2.push("<!--[!-->");
      Card($$renderer2, {
        class: "text-center py-12",
        children: ($$renderer3) => {
          $$renderer3.push(`<p class="text-xl text-text-muted">Tournament not found</p>`);
        }
      });
    }
    $$renderer2.push(`<!--]--></div>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte-iNqmaOOo.js.map
