import { ac as head, a9 as attr_class, ae as attr_style, aa as stringify, a7 as ensure_array_like } from './index2-Czpw-q62.js';
import { f as escape_html, c as ssr_context } from './context-hBREqJvE.js';
import { S as SingleElimBracket } from './SingleElimBracket-Df-_IjBN.js';
import { S as StatusBadge } from './StatusBadge-TKLyxm3X.js';

function onDestroy(fn) {
  /** @type {SSRContext} */
  ssr_context.r.on_destroy(fn);
}
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    let tournaments = data.tournaments || [];
    let matchesByTournament = data.matchesByTournament || {};
    let lastUpdate = (/* @__PURE__ */ new Date()).toLocaleTimeString();
    onDestroy(() => {
    });
    head("3x3oax", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Tournament Display</title>`);
      });
      $$renderer3.push(`<style>
		body {
			overflow: hidden;
		}
	</style>`);
    });
    $$renderer2.push(`<div class="min-h-screen bg-background text-text-primary p-6"><header class="flex items-center justify-between mb-6"><h1 class="text-display-title">🎮 TOURNAMENT OVERVIEW</h1> <div class="flex items-center gap-4 text-sm"><span class="text-text-muted">Last update: ${escape_html(lastUpdate)}</span> <div class="flex items-center gap-2"><div${attr_class(`w-2 h-2 rounded-full ${stringify("bg-red-500")}`)}></div> <span class="text-text-muted">${escape_html("Reconnecting...")}</span></div></div></header> `);
    if (tournaments.length === 0) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<div class="flex items-center justify-center h-[calc(100vh-200px)]"><div class="text-center"><p class="text-display-title text-text-muted">No Live Tournaments</p> <p class="text-display-match text-text-muted mt-4">Waiting for tournaments to start...</p></div></div>`);
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<div class="grid gap-6"${attr_style(`grid-template-columns: repeat(${stringify(Math.min(tournaments.length, 2))}, 1fr);`)}><!--[-->`);
      const each_array = ensure_array_like(tournaments);
      for (let $$index_2 = 0, $$length = each_array.length; $$index_2 < $$length; $$index_2++) {
        let tournament = each_array[$$index_2];
        const matches = matchesByTournament[tournament.id] || [];
        const liveMatches = matches.filter((m) => m.status === "in_progress");
        const readyMatches = matches.filter((m) => m.status === "ready");
        $$renderer2.push(`<div class="bg-surface rounded-2xl p-6"><div class="flex items-center justify-between mb-4"><div><h2 class="text-display-match font-bold">${escape_html(tournament.name)}</h2> <p class="text-display-player text-text-muted">${escape_html(tournament.game_name)}</p></div> `);
        StatusBadge($$renderer2, { status: tournament.status });
        $$renderer2.push(`<!----></div> `);
        if (liveMatches.length > 0) {
          $$renderer2.push("<!--[-->");
          $$renderer2.push(`<div class="bg-live/10 border-2 border-live rounded-xl p-4 mb-4"><div class="flex items-center gap-2 mb-3"><span class="relative flex h-3 w-3"><span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-live opacity-75"></span> <span class="relative inline-flex rounded-full h-3 w-3 bg-live"></span></span> <span class="text-live font-bold text-display-player">LIVE NOW</span></div> <!--[-->`);
          const each_array_1 = ensure_array_like(liveMatches);
          for (let $$index = 0, $$length2 = each_array_1.length; $$index < $$length2; $$index++) {
            let match = each_array_1[$$index];
            $$renderer2.push(`<div class="bg-background/50 rounded-lg p-3 mb-2 last:mb-0"><div class="flex items-center justify-between"><span class="text-display-player font-medium">${escape_html(match.team1_name || "TBD")} vs ${escape_html(match.team2_name || "TBD")}</span> <span class="text-display-player font-bold">${escape_html(match.score_team1)} - ${escape_html(match.score_team2)}</span></div> `);
            if (match.station_name) {
              $$renderer2.push("<!--[-->");
              $$renderer2.push(`<p class="text-sm text-text-muted mt-1">Station: ${escape_html(match.station_name)}</p>`);
            } else {
              $$renderer2.push("<!--[!-->");
            }
            $$renderer2.push(`<!--]--></div>`);
          }
          $$renderer2.push(`<!--]--></div>`);
        } else {
          $$renderer2.push("<!--[!-->");
        }
        $$renderer2.push(`<!--]--> `);
        if (readyMatches.length > 0) {
          $$renderer2.push("<!--[-->");
          $$renderer2.push(`<div class="mb-4"><p class="text-text-muted text-sm mb-2">NEXT UP:</p> <!--[-->`);
          const each_array_2 = ensure_array_like(readyMatches.slice(0, 2));
          for (let $$index_1 = 0, $$length2 = each_array_2.length; $$index_1 < $$length2; $$index_1++) {
            let match = each_array_2[$$index_1];
            $$renderer2.push(`<div class="bg-background rounded-lg p-2 mb-1 text-sm">${escape_html(match.team1_name || "TBD")} vs ${escape_html(match.team2_name || "TBD")} `);
            if (match.station_name) {
              $$renderer2.push("<!--[-->");
              $$renderer2.push(`<span class="text-text-muted">• ${escape_html(match.station_name)}</span>`);
            } else {
              $$renderer2.push("<!--[!-->");
            }
            $$renderer2.push(`<!--]--></div>`);
          }
          $$renderer2.push(`<!--]--></div>`);
        } else {
          $$renderer2.push("<!--[!-->");
        }
        $$renderer2.push(`<!--]--> <div class="overflow-auto max-h-96">`);
        SingleElimBracket($$renderer2, { matches, showStations: false });
        $$renderer2.push(`<!----></div></div>`);
      }
      $$renderer2.push(`<!--]--></div> `);
      if (data.upcomingTournaments && data.upcomingTournaments.length > 0) {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<footer class="fixed bottom-0 left-0 right-0 bg-surface border-t border-slate-700 p-4"><div class="flex items-center gap-8"><span class="text-text-muted font-medium">COMING UP:</span> <!--[-->`);
        const each_array_3 = ensure_array_like(data.upcomingTournaments.slice(0, 4));
        for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
          let upcoming = each_array_3[$$index_3];
          $$renderer2.push(`<span class="text-display-player">${escape_html(upcoming.name)} `);
          if (upcoming.scheduled_start) {
            $$renderer2.push("<!--[-->");
            $$renderer2.push(`<span class="text-text-muted">@ ${escape_html(new Date(upcoming.scheduled_start).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }))}</span>`);
          } else {
            $$renderer2.push("<!--[!-->");
          }
          $$renderer2.push(`<!--]--> <span class="text-text-muted">(${escape_html(upcoming.player_count)} players)</span></span>`);
        }
        $$renderer2.push(`<!--]--></div></footer>`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]--></div>`);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte-1HKvSoe2.js.map
