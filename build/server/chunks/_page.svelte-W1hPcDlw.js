import { ac as head, a7 as ensure_array_like, a8 as attr, aa as stringify } from './index2-Czpw-q62.js';
import { C as Card } from './Card-CapUmzTf.js';
import { S as StatusBadge } from './StatusBadge-TKLyxm3X.js';
import { B as Button } from './Button-Bo4I0D6y.js';
import { f as escape_html } from './context-hBREqJvE.js';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    head("1uha8ag", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Tournament Brackets - Local LAN Events</title>`);
      });
    });
    $$renderer2.push(`<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"><div class="text-center mb-12"><h1 class="text-4xl font-bold mb-4">🎮 Tournament Brackets</h1> <p class="text-xl text-text-muted">Local LAN Tournament Management</p> <div class="mt-6"><a href="/signup">`);
    Button($$renderer2, {
      size: "lg",
      children: ($$renderer3) => {
        $$renderer3.push(`<!---->Sign Up for Tournaments`);
      }
    });
    $$renderer2.push(`<!----></a></div></div> `);
    if (data.liveTournaments && data.liveTournaments.length > 0) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<section class="mb-10"><h2 class="text-2xl font-bold mb-4 flex items-center gap-2"><span class="relative flex h-3 w-3"><span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-live opacity-75"></span> <span class="relative inline-flex rounded-full h-3 w-3 bg-live"></span></span> Live Now</h2> <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"><!--[-->`);
      const each_array = ensure_array_like(data.liveTournaments);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let tournament = each_array[$$index];
        Card($$renderer2, {
          class: "hover:ring-2 hover:ring-live transition-all",
          children: ($$renderer3) => {
            $$renderer3.push(`<div class="flex items-start justify-between mb-3"><h3 class="text-lg font-semibold">${escape_html(tournament.name)}</h3> `);
            StatusBadge($$renderer3, { status: "live", size: "sm" });
            $$renderer3.push(`<!----></div> <p class="text-text-muted mb-2">${escape_html(tournament.game_name)}</p> <p class="text-sm text-text-muted mb-4">${escape_html(tournament.player_count)} players • ${escape_html(tournament.format.replace("_", " "))}</p> <a${attr("href", `/tournaments/${stringify(tournament.id)}`)} class="text-primary hover:underline">View Bracket →</a>`);
          }
        });
      }
      $$renderer2.push(`<!--]--></div></section>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (data.upcomingTournaments && data.upcomingTournaments.length > 0) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<section class="mb-10"><h2 class="text-2xl font-bold mb-4">⏰ Upcoming</h2> <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"><!--[-->`);
      const each_array_1 = ensure_array_like(data.upcomingTournaments);
      for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
        let tournament = each_array_1[$$index_1];
        Card($$renderer2, {
          class: "hover:ring-2 hover:ring-upcoming transition-all",
          children: ($$renderer3) => {
            $$renderer3.push(`<div class="flex items-start justify-between mb-3"><h3 class="text-lg font-semibold">${escape_html(tournament.name)}</h3> `);
            StatusBadge($$renderer3, { status: "registration", size: "sm" });
            $$renderer3.push(`<!----></div> <p class="text-text-muted mb-2">${escape_html(tournament.game_name)}</p> <p class="text-sm text-text-muted mb-2">${escape_html(tournament.player_count)}/${escape_html(tournament.max_players || "∞")} players</p> `);
            if (tournament.scheduled_start) {
              $$renderer3.push("<!--[-->");
              $$renderer3.push(`<p class="text-sm text-upcoming mb-4">Starts: ${escape_html(new Date(tournament.scheduled_start).toLocaleString())}</p>`);
            } else {
              $$renderer3.push("<!--[!-->");
            }
            $$renderer3.push(`<!--]--> <a href="/signup" class="text-primary hover:underline">Sign Up →</a>`);
          }
        });
      }
      $$renderer2.push(`<!--]--></div></section>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (data.completedTournaments && data.completedTournaments.length > 0) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<section class="mb-10"><h2 class="text-2xl font-bold mb-4">🏆 Completed</h2> <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"><!--[-->`);
      const each_array_2 = ensure_array_like(data.completedTournaments);
      for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
        let tournament = each_array_2[$$index_2];
        Card($$renderer2, {
          class: "opacity-80",
          children: ($$renderer3) => {
            $$renderer3.push(`<div class="flex items-start justify-between mb-3"><h3 class="text-lg font-semibold">${escape_html(tournament.name)}</h3> `);
            StatusBadge($$renderer3, { status: "completed", size: "sm" });
            $$renderer3.push(`<!----></div> <p class="text-text-muted mb-2">${escape_html(tournament.game_name)}</p> `);
            if (tournament.winner_name) {
              $$renderer3.push("<!--[-->");
              $$renderer3.push(`<p class="text-completed font-medium mb-4">🏆 Winner: ${escape_html(tournament.winner_name)}</p>`);
            } else {
              $$renderer3.push("<!--[!-->");
            }
            $$renderer3.push(`<!--]--> <a${attr("href", `/tournaments/${stringify(tournament.id)}`)} class="text-primary hover:underline">View Results →</a>`);
          }
        });
      }
      $$renderer2.push(`<!--]--></div></section>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> `);
    if ((!data.liveTournaments || data.liveTournaments.length === 0) && (!data.upcomingTournaments || data.upcomingTournaments.length === 0) && (!data.completedTournaments || data.completedTournaments.length === 0)) {
      $$renderer2.push("<!--[-->");
      Card($$renderer2, {
        class: "text-center py-12",
        children: ($$renderer3) => {
          $$renderer3.push(`<p class="text-xl text-text-muted mb-4">No tournaments yet</p> <p class="text-text-muted">Check back later or ask an admin to create one!</p>`);
        }
      });
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--></div>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte-W1hPcDlw.js.map
