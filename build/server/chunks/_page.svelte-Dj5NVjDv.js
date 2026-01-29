import { ac as head, a7 as ensure_array_like, a8 as attr, aa as stringify } from './index2-Czpw-q62.js';
import { C as Card } from './Card-CapUmzTf.js';
import { S as StatusBadge } from './StatusBadge-TKLyxm3X.js';
import { f as escape_html } from './context-hBREqJvE.js';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    head("1jef3w8", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Admin Dashboard - Tournament Brackets</title>`);
      });
    });
    $$renderer2.push(`<div><h1 class="text-3xl font-bold mb-6">Dashboard</h1> <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">`);
    Card($$renderer2, {
      children: ($$renderer3) => {
        $$renderer3.push(`<div class="text-text-muted text-sm">Active Tournaments</div> <div class="text-3xl font-bold mt-1">${escape_html(data.stats?.activeTournaments ?? 0)}</div>`);
      }
    });
    $$renderer2.push(`<!----> `);
    Card($$renderer2, {
      children: ($$renderer3) => {
        $$renderer3.push(`<div class="text-text-muted text-sm">Total Players</div> <div class="text-3xl font-bold mt-1">${escape_html(data.stats?.totalPlayers ?? 0)}</div>`);
      }
    });
    $$renderer2.push(`<!----> `);
    Card($$renderer2, {
      children: ($$renderer3) => {
        $$renderer3.push(`<div class="text-text-muted text-sm">Matches Today</div> <div class="text-3xl font-bold mt-1">${escape_html(data.stats?.matchesToday ?? 0)}</div>`);
      }
    });
    $$renderer2.push(`<!----> `);
    Card($$renderer2, {
      children: ($$renderer3) => {
        $$renderer3.push(`<div class="text-text-muted text-sm">Available Stations</div> <div class="text-3xl font-bold mt-1">${escape_html(data.stats?.availableStations ?? 0)}</div>`);
      }
    });
    $$renderer2.push(`<!----></div> <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">`);
    Card($$renderer2, {
      children: ($$renderer3) => {
        $$renderer3.push(`<h2 class="text-xl font-semibold mb-4">Live Tournaments</h2> `);
        if (data.liveTournaments && data.liveTournaments.length > 0) {
          $$renderer3.push("<!--[-->");
          $$renderer3.push(`<ul class="space-y-3"><!--[-->`);
          const each_array = ensure_array_like(data.liveTournaments);
          for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
            let tournament = each_array[$$index];
            $$renderer3.push(`<li class="flex items-center justify-between p-3 bg-background rounded-lg"><div><div class="font-medium">${escape_html(tournament.name)}</div> <div class="text-sm text-text-muted">${escape_html(tournament.game_name)}</div></div> <div class="flex items-center gap-2">`);
            StatusBadge($$renderer3, { status: "live", size: "sm" });
            $$renderer3.push(`<!----> <a${attr("href", `/admin/tournaments/${stringify(tournament.id)}/bracket`)} class="text-primary hover:underline text-sm">Manage →</a></div></li>`);
          }
          $$renderer3.push(`<!--]--></ul>`);
        } else {
          $$renderer3.push("<!--[!-->");
          $$renderer3.push(`<p class="text-text-muted">No live tournaments</p>`);
        }
        $$renderer3.push(`<!--]-->`);
      }
    });
    $$renderer2.push(`<!----> `);
    Card($$renderer2, {
      children: ($$renderer3) => {
        $$renderer3.push(`<h2 class="text-xl font-semibold mb-4">Recent Activity</h2> `);
        if (data.recentActivity && data.recentActivity.length > 0) {
          $$renderer3.push("<!--[-->");
          $$renderer3.push(`<ul class="space-y-3"><!--[-->`);
          const each_array_1 = ensure_array_like(data.recentActivity);
          for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
            let activity = each_array_1[$$index_1];
            $$renderer3.push(`<li class="flex items-start gap-3 p-3 bg-background rounded-lg"><div class="flex-1"><div class="text-sm">${escape_html(activity.action)}</div> <div class="text-xs text-text-muted">${escape_html(activity.created_at)}</div></div></li>`);
          }
          $$renderer3.push(`<!--]--></ul>`);
        } else {
          $$renderer3.push("<!--[!-->");
          $$renderer3.push(`<p class="text-text-muted">No recent activity</p>`);
        }
        $$renderer3.push(`<!--]-->`);
      }
    });
    $$renderer2.push(`<!----></div></div>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte-Dj5NVjDv.js.map
