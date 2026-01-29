import { a4 as bind_props, $ as attr, a0 as attr_class, a1 as stringify, a3 as head, _ as ensure_array_like } from "../../../../../../chunks/index2.js";
import { C as Card } from "../../../../../../chunks/Card.js";
import { B as Button } from "../../../../../../chunks/Button.js";
import { S as StatusBadge } from "../../../../../../chunks/StatusBadge.js";
import { S as SingleElimBracket } from "../../../../../../chunks/SingleElimBracket.js";
import { M as Modal } from "../../../../../../chunks/Modal.js";
import { S as Select } from "../../../../../../chunks/Select.js";
import { e as escape_html } from "../../../../../../chunks/context.js";
function ScoreEntry($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { match, bestOf, open = false, onclose, onsave } = $$props;
    let score_team1 = match.score_team1;
    let score_team2 = match.score_team2;
    let result_type = match.result_type || "normal";
    let loading = false;
    const maxWins = Math.ceil(bestOf / 2);
    const winner_id = (() => {
      if (result_type === "forfeit" || result_type === "dq") {
        return score_team1 >= score_team2 ? match.team1_id : match.team2_id;
      }
      if (score_team1 >= maxWins) return match.team1_id;
      if (score_team2 >= maxWins) return match.team2_id;
      return null;
    })();
    const canComplete = (winner_id !== null || result_type === "bye") && match.team1_id && match.team2_id;
    async function handleSave() {
      if (!canComplete || !winner_id) return;
      loading = true;
      try {
        onsave?.({ winner_id, score_team1, score_team2, result_type });
      } finally {
        loading = false;
      }
    }
    function handleClose() {
      open = false;
      onclose?.();
    }
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      Modal($$renderer3, {
        title: `Match #${stringify(match.match_number)} - Score Entry`,
        onclose,
        get open() {
          return open;
        },
        set open($$value) {
          open = $$value;
          $$settled = false;
        },
        children: ($$renderer4) => {
          $$renderer4.push(`<div class="space-y-6"><div class="text-center text-sm text-text-muted">Round ${escape_html(match.round)} • Best of ${escape_html(bestOf)} `);
          if (match.station_name) {
            $$renderer4.push("<!--[-->");
            $$renderer4.push(`• Station: ${escape_html(match.station_name)}`);
          } else {
            $$renderer4.push("<!--[!-->");
          }
          $$renderer4.push(`<!--]--></div> <div class="flex items-center justify-center gap-8"><div class="text-center"><div class="text-lg font-medium mb-2">${escape_html(match.team1_name || "TBD")}</div> <div class="flex items-center gap-2"><button class="w-10 h-10 rounded-lg bg-slate-700 hover:bg-slate-600 text-xl"${attr("disabled", score_team1 <= 0, true)}>-</button> <div${attr_class("w-16 h-16 flex items-center justify-center text-3xl font-bold bg-background rounded-lg", void 0, { "text-completed": winner_id === match.team1_id })}>${escape_html(score_team1)}</div> <button class="w-10 h-10 rounded-lg bg-slate-700 hover:bg-slate-600 text-xl"${attr("disabled", score_team1 >= maxWins, true)}>+</button></div></div> <div class="text-2xl text-text-muted font-bold">VS</div> <div class="text-center"><div class="text-lg font-medium mb-2">${escape_html(match.team2_name || "TBD")}</div> <div class="flex items-center gap-2"><button class="w-10 h-10 rounded-lg bg-slate-700 hover:bg-slate-600 text-xl"${attr("disabled", score_team2 <= 0, true)}>-</button> <div${attr_class("w-16 h-16 flex items-center justify-center text-3xl font-bold bg-background rounded-lg", void 0, { "text-completed": winner_id === match.team2_id })}>${escape_html(score_team2)}</div> <button class="w-10 h-10 rounded-lg bg-slate-700 hover:bg-slate-600 text-xl"${attr("disabled", score_team2 >= maxWins, true)}>+</button></div></div></div> <div class="text-center text-text-muted">Series: ${escape_html(score_team1)} - ${escape_html(score_team2)} `);
          if (winner_id) {
            $$renderer4.push("<!--[-->");
            $$renderer4.push(`<span class="text-completed ml-2">Winner: ${escape_html(winner_id === match.team1_id ? match.team1_name : match.team2_name)}</span>`);
          } else {
            $$renderer4.push("<!--[!-->");
          }
          $$renderer4.push(`<!--]--></div> `);
          Select($$renderer4, {
            label: "Result Type",
            get value() {
              return result_type;
            },
            set value($$value) {
              result_type = $$value;
              $$settled = false;
            },
            children: ($$renderer5) => {
              $$renderer5.option({ value: "normal" }, ($$renderer6) => {
                $$renderer6.push(`Normal`);
              });
              $$renderer5.push(` `);
              $$renderer5.option({ value: "forfeit" }, ($$renderer6) => {
                $$renderer6.push(`Forfeit`);
              });
              $$renderer5.push(` `);
              $$renderer5.option({ value: "dq" }, ($$renderer6) => {
                $$renderer6.push(`Disqualification`);
              });
            },
            $$slots: { default: true }
          });
          $$renderer4.push(`<!----> <div class="flex justify-end gap-3 pt-4 border-t border-slate-700">`);
          Button($$renderer4, {
            variant: "secondary",
            onclick: handleClose,
            children: ($$renderer5) => {
              $$renderer5.push(`<!---->Cancel`);
            }
          });
          $$renderer4.push(`<!----> `);
          Button($$renderer4, {
            variant: "success",
            onclick: handleSave,
            disabled: !canComplete,
            loading,
            children: ($$renderer5) => {
              $$renderer5.push(`<!---->Complete Match`);
            }
          });
          $$renderer4.push(`<!----></div></div>`);
        },
        $$slots: { default: true }
      });
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
    bind_props($$props, { open });
  });
}
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    let selectedMatch = null;
    let scoreEntryOpen = false;
    let error = "";
    const readyMatches = data.matches.filter((m) => m.status === "ready" && m.team1_id && m.team2_id);
    const liveMatches = data.matches.filter((m) => m.status === "in_progress");
    function handleMatchClick(match) {
      const fullMatch = data.matches.find((m) => m.id === match.id);
      if (fullMatch && fullMatch.status !== "completed") {
        selectedMatch = fullMatch;
        scoreEntryOpen = true;
      }
    }
    async function handleSaveScore(scoreData) {
      if (!selectedMatch) return;
      error = "";
      try {
        const response = await fetch(`/api/admin/matches/${selectedMatch.id}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(scoreData)
        });
        const result = await response.json();
        if (!response.ok) {
          error = result.error || "Failed to save score";
          return;
        }
        window.location.reload();
      } catch (err) {
        error = "An error occurred. Please try again.";
      }
    }
    async function handleSetMatchStatus(matchId, status) {
      try {
        const response = await fetch(`/api/admin/matches/${matchId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status })
        });
        if (!response.ok) {
          const result = await response.json();
          error = result.error || "Failed to update match status";
          return;
        }
        window.location.reload();
      } catch (err) {
        error = "An error occurred. Please try again.";
      }
    }
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      head("1gbd4wu", $$renderer3, ($$renderer4) => {
        $$renderer4.title(($$renderer5) => {
          $$renderer5.push(`<title>Bracket - ${escape_html(data.tournament?.name || "Tournament")} - Admin</title>`);
        });
      });
      if (data.tournament) {
        $$renderer3.push("<!--[-->");
        $$renderer3.push(`<div><div class="flex items-center justify-between mb-6"><div><div class="flex items-center gap-3"><h1 class="text-3xl font-bold">${escape_html(data.tournament.name)}</h1> `);
        StatusBadge($$renderer3, { status: data.tournament.status });
        $$renderer3.push(`<!----></div> <p class="text-text-muted">${escape_html(data.tournament.game_name)} • ${escape_html(data.tournament.format.replace("_", " "))} • Best of
					${escape_html(data.tournament.best_of)}</p></div> <div class="flex gap-2"><a${attr("href", `/admin/tournaments/${stringify(data.tournament.id)}/players`)}>`);
        Button($$renderer3, {
          variant: "secondary",
          children: ($$renderer4) => {
            $$renderer4.push(`<!---->Manage Players`);
          }
        });
        $$renderer3.push(`<!----></a> <a${attr("href", `/tournaments/${stringify(data.tournament.id)}`)} target="_blank">`);
        Button($$renderer3, {
          variant: "secondary",
          children: ($$renderer4) => {
            $$renderer4.push(`<!---->View Public`);
          }
        });
        $$renderer3.push(`<!----></a></div></div> `);
        if (error) {
          $$renderer3.push("<!--[-->");
          $$renderer3.push(`<div class="bg-red-900/20 border border-red-500 text-red-400 px-4 py-3 rounded-lg mb-4">${escape_html(error)}</div>`);
        } else {
          $$renderer3.push("<!--[!-->");
        }
        $$renderer3.push(`<!--]--> `);
        if (liveMatches.length > 0 || readyMatches.length > 0) {
          $$renderer3.push("<!--[-->");
          Card($$renderer3, {
            class: "mb-6",
            children: ($$renderer4) => {
              $$renderer4.push(`<h2 class="text-lg font-semibold mb-3">Active Matches</h2> <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3"><!--[-->`);
              const each_array = ensure_array_like(liveMatches);
              for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
                let match = each_array[$$index];
                $$renderer4.push(`<div class="bg-background rounded-lg p-3 border-2 border-live"><div class="flex items-center justify-between mb-2"><span class="text-sm text-text-muted">Match #${escape_html(match.match_number)}</span> `);
                StatusBadge($$renderer4, { status: "live", size: "sm" });
                $$renderer4.push(`<!----></div> <div class="font-medium">${escape_html(match.team1_name || "TBD")} vs ${escape_html(match.team2_name || "TBD")}</div> <div class="text-sm text-text-muted">Score: ${escape_html(match.score_team1)} - ${escape_html(match.score_team2)}</div> `);
                Button($$renderer4, {
                  size: "sm",
                  class: "mt-2 w-full",
                  onclick: () => handleMatchClick(match),
                  children: ($$renderer5) => {
                    $$renderer5.push(`<!---->Enter Score`);
                  }
                });
                $$renderer4.push(`<!----></div>`);
              }
              $$renderer4.push(`<!--]--> <!--[-->`);
              const each_array_1 = ensure_array_like(readyMatches);
              for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
                let match = each_array_1[$$index_1];
                $$renderer4.push(`<div class="bg-background rounded-lg p-3"><div class="flex items-center justify-between mb-2"><span class="text-sm text-text-muted">Match #${escape_html(match.match_number)}</span> `);
                StatusBadge($$renderer4, { status: "upcoming", size: "sm" });
                $$renderer4.push(`<!----></div> <div class="font-medium">${escape_html(match.team1_name || "TBD")} vs ${escape_html(match.team2_name || "TBD")}</div> <div class="flex gap-2 mt-2">`);
                Button($$renderer4, {
                  size: "sm",
                  variant: "secondary",
                  onclick: () => handleSetMatchStatus(match.id, "in_progress"),
                  children: ($$renderer5) => {
                    $$renderer5.push(`<!---->Start`);
                  }
                });
                $$renderer4.push(`<!----> `);
                Button($$renderer4, {
                  size: "sm",
                  onclick: () => handleMatchClick(match),
                  children: ($$renderer5) => {
                    $$renderer5.push(`<!---->Enter Score`);
                  }
                });
                $$renderer4.push(`<!----></div></div>`);
              }
              $$renderer4.push(`<!--]--></div>`);
            }
          });
        } else {
          $$renderer3.push("<!--[!-->");
        }
        $$renderer3.push(`<!--]--> `);
        Card($$renderer3, {
          children: ($$renderer4) => {
            $$renderer4.push(`<h2 class="text-lg font-semibold mb-4">Bracket</h2> `);
            if (data.matches.length > 0) {
              $$renderer4.push("<!--[-->");
              SingleElimBracket($$renderer4, {
                matches: data.matches,
                onMatchClick: handleMatchClick,
                showStations: true
              });
            } else {
              $$renderer4.push("<!--[!-->");
              $$renderer4.push(`<p class="text-text-muted text-center py-8">No bracket generated yet</p>`);
            }
            $$renderer4.push(`<!--]-->`);
          }
        });
        $$renderer3.push(`<!----> `);
        if (selectedMatch) {
          $$renderer3.push("<!--[-->");
          ScoreEntry($$renderer3, {
            match: selectedMatch,
            bestOf: data.tournament.best_of,
            onclose: () => selectedMatch = null,
            onsave: handleSaveScore,
            get open() {
              return scoreEntryOpen;
            },
            set open($$value) {
              scoreEntryOpen = $$value;
              $$settled = false;
            }
          });
        } else {
          $$renderer3.push("<!--[!-->");
        }
        $$renderer3.push(`<!--]--></div>`);
      } else {
        $$renderer3.push("<!--[!-->");
        Card($$renderer3, {
          class: "text-center py-12",
          children: ($$renderer4) => {
            $$renderer4.push(`<p class="text-text-muted">Tournament not found</p>`);
          }
        });
      }
      $$renderer3.push(`<!--]-->`);
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
  });
}
export {
  _page as default
};
