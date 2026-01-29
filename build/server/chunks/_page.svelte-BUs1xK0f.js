import { ac as head, a8 as attr, aa as stringify } from './index2-Czpw-q62.js';
import { g as goto } from './client-DjTto3iB.js';
import { C as Card } from './Card-CapUmzTf.js';
import { B as Button } from './Button-Bo4I0D6y.js';
import { I as Input } from './Input-6Zv19sDX.js';
import { S as Select } from './Select-DlVL2e86.js';
import { M as Modal } from './Modal-CyiZ5QV8.js';
import { S as StatusBadge } from './StatusBadge-TKLyxm3X.js';
import { f as escape_html } from './context-hBREqJvE.js';
import './exports-CA5lG8jS.js';
import './index-oRGl9_hv.js';
import './state.svelte-d4oL03t4.js';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    let name = data.tournament?.name || "";
    let format = data.tournament?.format || "single_elim";
    let status = data.tournament?.status || "registration";
    let team_size = data.tournament?.team_size || 1;
    let best_of = data.tournament?.best_of || 1;
    let max_players = data.tournament?.max_players || "";
    let description = data.tournament?.description || "";
    let loading = false;
    let generating = false;
    let resetting = false;
    let error = "";
    let success = "";
    let resetModalOpen = false;
    let resetKeepPlayers = true;
    let resetClearSeeds = true;
    async function handleSave() {
      error = "";
      success = "";
      loading = true;
      try {
        const response = await fetch(`/api/tournaments/${data.tournament?.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            format,
            status,
            team_size,
            best_of,
            max_players: max_players || null,
            description: description || null
          })
        });
        const result = await response.json();
        if (!response.ok) {
          error = result.error || "Failed to update tournament";
          return;
        }
        success = "Tournament updated successfully!";
      } catch (err) {
        error = "An error occurred. Please try again.";
      } finally {
        loading = false;
      }
    }
    async function handleGenerateBracket() {
      if (!confirm("This will generate teams and start the tournament. Continue?")) {
        return;
      }
      generating = true;
      error = "";
      try {
        const response = await fetch(`/api/admin/tournaments/${data.tournament?.id}/generate-bracket`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ regenerate: false })
        });
        const result = await response.json();
        if (!response.ok) {
          error = result.error || "Failed to generate bracket";
          return;
        }
        goto(`/admin/tournaments/${data.tournament?.id}/bracket`);
      } catch (err) {
        error = "An error occurred. Please try again.";
      } finally {
        generating = false;
      }
    }
    async function handleReset() {
      resetting = true;
      error = "";
      try {
        const response = await fetch(`/api/admin/tournaments/${data.tournament?.id}/reset`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ keepPlayers: resetKeepPlayers, resetSeeds: resetClearSeeds })
        });
        const result = await response.json();
        if (!response.ok) {
          error = result.error || "Failed to reset tournament";
          return;
        }
        success = result.message || "Tournament reset successfully!";
        resetModalOpen = false;
        window.location.reload();
      } catch (err) {
        error = "An error occurred. Please try again.";
      } finally {
        resetting = false;
      }
    }
    async function handleClearSeeds() {
      if (!confirm("Clear all player and team seeds?")) {
        return;
      }
      error = "";
      try {
        const response = await fetch(`/api/admin/tournaments/${data.tournament?.id}/seeds`, { method: "DELETE" });
        const result = await response.json();
        if (!response.ok) {
          error = result.error || "Failed to clear seeds";
          return;
        }
        success = "Seeds cleared successfully!";
        window.location.reload();
      } catch (err) {
        error = "An error occurred. Please try again.";
      }
    }
    async function handleDelete() {
      if (!confirm("Are you sure you want to delete this tournament? This cannot be undone.")) {
        return;
      }
      try {
        const response = await fetch(`/api/tournaments/${data.tournament?.id}`, { method: "DELETE" });
        if (!response.ok) {
          const result = await response.json();
          error = result.error || "Failed to delete tournament";
          return;
        }
        goto("/admin/tournaments");
      } catch (err) {
        error = "An error occurred. Please try again.";
      }
    }
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      head("fjmz3j", $$renderer3, ($$renderer4) => {
        $$renderer4.title(($$renderer5) => {
          $$renderer5.push(`<title>Edit ${escape_html(data.tournament?.name || "Tournament")} - Admin</title>`);
        });
      });
      if (data.tournament) {
        $$renderer3.push("<!--[-->");
        $$renderer3.push(`<div class="max-w-2xl"><div class="flex items-center justify-between mb-6"><div class="flex items-center gap-3"><h1 class="text-3xl font-bold">${escape_html(data.tournament.name)}</h1> `);
        StatusBadge($$renderer3, { status: data.tournament.status });
        $$renderer3.push(`<!----></div></div> `);
        if (error) {
          $$renderer3.push("<!--[-->");
          $$renderer3.push(`<div class="bg-red-900/20 border border-red-500 text-red-400 px-4 py-3 rounded-lg mb-4">${escape_html(error)}</div>`);
        } else {
          $$renderer3.push("<!--[!-->");
        }
        $$renderer3.push(`<!--]--> `);
        if (success) {
          $$renderer3.push("<!--[-->");
          $$renderer3.push(`<div class="bg-green-900/20 border border-green-500 text-green-400 px-4 py-3 rounded-lg mb-4">${escape_html(success)}</div>`);
        } else {
          $$renderer3.push("<!--[!-->");
        }
        $$renderer3.push(`<!--]--> `);
        if (data.tournament.status === "registration") {
          $$renderer3.push("<!--[-->");
          Card($$renderer3, {
            class: "mb-6",
            children: ($$renderer4) => {
              $$renderer4.push(`<h2 class="text-lg font-semibold mb-3">Quick Actions</h2> <div class="flex flex-wrap gap-3">`);
              Button($$renderer4, {
                onclick: handleGenerateBracket,
                loading: generating,
                children: ($$renderer5) => {
                  $$renderer5.push(`<!---->Generate Bracket &amp; Start`);
                }
              });
              $$renderer4.push(`<!----> <a${attr("href", `/admin/tournaments/${stringify(data.tournament.id)}/players`)}>`);
              Button($$renderer4, {
                variant: "secondary",
                children: ($$renderer5) => {
                  $$renderer5.push(`<!---->Manage Players (${escape_html(data.tournament.player_count)})`);
                }
              });
              $$renderer4.push(`<!----></a> `);
              Button($$renderer4, {
                variant: "secondary",
                onclick: handleClearSeeds,
                children: ($$renderer5) => {
                  $$renderer5.push(`<!---->Clear Seeds`);
                }
              });
              $$renderer4.push(`<!----></div> <p class="text-sm text-text-muted mt-3">Generating the bracket will form teams and start the tournament.</p>`);
            }
          });
        } else {
          $$renderer3.push("<!--[!-->");
          Card($$renderer3, {
            class: "mb-6",
            children: ($$renderer4) => {
              $$renderer4.push(`<h2 class="text-lg font-semibold mb-3">Tournament Actions</h2> <div class="flex flex-wrap gap-3"><a${attr("href", `/admin/tournaments/${stringify(data.tournament.id)}/bracket`)}>`);
              Button($$renderer4, {
                children: ($$renderer5) => {
                  $$renderer5.push(`<!---->Manage Bracket`);
                }
              });
              $$renderer4.push(`<!----></a> <a${attr("href", `/admin/tournaments/${stringify(data.tournament.id)}/players`)}>`);
              Button($$renderer4, {
                variant: "secondary",
                children: ($$renderer5) => {
                  $$renderer5.push(`<!---->Manage Players`);
                }
              });
              $$renderer4.push(`<!----></a> `);
              Button($$renderer4, {
                variant: "danger",
                onclick: () => resetModalOpen = true,
                children: ($$renderer5) => {
                  $$renderer5.push(`<!---->Reset Tournament`);
                }
              });
              $$renderer4.push(`<!----></div> <p class="text-sm text-text-muted mt-3">Resetting will delete all matches and teams, returning to registration status.</p>`);
            }
          });
        }
        $$renderer3.push(`<!--]--> `);
        Card($$renderer3, {
          class: "space-y-4",
          children: ($$renderer4) => {
            $$renderer4.push(`<h2 class="text-lg font-semibold">Tournament Details</h2> `);
            Input($$renderer4, {
              label: "Tournament Name",
              get value() {
                return name;
              },
              set value($$value) {
                name = $$value;
                $$settled = false;
              }
            });
            $$renderer4.push(`<!----> `);
            Select($$renderer4, {
              label: "Status",
              get value() {
                return status;
              },
              set value($$value) {
                status = $$value;
                $$settled = false;
              },
              children: ($$renderer5) => {
                $$renderer5.option({ value: "registration" }, ($$renderer6) => {
                  $$renderer6.push(`Registration`);
                });
                $$renderer5.push(` `);
                $$renderer5.option({ value: "in_progress" }, ($$renderer6) => {
                  $$renderer6.push(`In Progress`);
                });
                $$renderer5.push(` `);
                $$renderer5.option({ value: "completed" }, ($$renderer6) => {
                  $$renderer6.push(`Completed`);
                });
                $$renderer5.push(` `);
                $$renderer5.option({ value: "cancelled" }, ($$renderer6) => {
                  $$renderer6.push(`Cancelled`);
                });
              },
              $$slots: { default: true }
            });
            $$renderer4.push(`<!----> `);
            Select($$renderer4, {
              label: "Format",
              get value() {
                return format;
              },
              set value($$value) {
                format = $$value;
                $$settled = false;
              },
              children: ($$renderer5) => {
                $$renderer5.option({ value: "single_elim" }, ($$renderer6) => {
                  $$renderer6.push(`Single Elimination`);
                });
                $$renderer5.push(` `);
                $$renderer5.option({ value: "double_elim" }, ($$renderer6) => {
                  $$renderer6.push(`Double Elimination`);
                });
                $$renderer5.push(` `);
                $$renderer5.option({ value: "round_robin" }, ($$renderer6) => {
                  $$renderer6.push(`Round Robin`);
                });
                $$renderer5.push(` `);
                $$renderer5.option({ value: "swiss" }, ($$renderer6) => {
                  $$renderer6.push(`Swiss System`);
                });
              },
              $$slots: { default: true }
            });
            $$renderer4.push(`<!----> <div class="grid grid-cols-2 gap-4">`);
            Input($$renderer4, {
              type: "number",
              label: "Team Size",
              get value() {
                return team_size;
              },
              set value($$value) {
                team_size = $$value;
                $$settled = false;
              }
            });
            $$renderer4.push(`<!----> `);
            Select($$renderer4, {
              label: "Best Of",
              get value() {
                return best_of;
              },
              set value($$value) {
                best_of = $$value;
                $$settled = false;
              },
              children: ($$renderer5) => {
                $$renderer5.option({ value: 1 }, ($$renderer6) => {
                  $$renderer6.push(`Best of 1`);
                });
                $$renderer5.push(` `);
                $$renderer5.option({ value: 3 }, ($$renderer6) => {
                  $$renderer6.push(`Best of 3`);
                });
                $$renderer5.push(` `);
                $$renderer5.option({ value: 5 }, ($$renderer6) => {
                  $$renderer6.push(`Best of 5`);
                });
                $$renderer5.push(` `);
                $$renderer5.option({ value: 7 }, ($$renderer6) => {
                  $$renderer6.push(`Best of 7`);
                });
              },
              $$slots: { default: true }
            });
            $$renderer4.push(`<!----></div> `);
            Input($$renderer4, {
              type: "number",
              label: "Max Players",
              placeholder: "Leave empty for unlimited",
              get value() {
                return max_players;
              },
              set value($$value) {
                max_players = $$value;
                $$settled = false;
              }
            });
            $$renderer4.push(`<!----> <div><label class="block text-sm font-medium text-text-muted mb-1">Description</label> <textarea rows="3" class="input">`);
            const $$body = escape_html(description);
            if ($$body) {
              $$renderer4.push(`${$$body}`);
            }
            $$renderer4.push(`</textarea></div> <div class="flex justify-between pt-4">`);
            Button($$renderer4, {
              variant: "danger",
              onclick: handleDelete,
              children: ($$renderer5) => {
                $$renderer5.push(`<!---->Delete Tournament`);
              }
            });
            $$renderer4.push(`<!----> `);
            Button($$renderer4, {
              onclick: handleSave,
              loading,
              children: ($$renderer5) => {
                $$renderer5.push(`<!---->Save Changes`);
              }
            });
            $$renderer4.push(`<!----></div>`);
          }
        });
        $$renderer3.push(`<!----></div> `);
        Modal($$renderer3, {
          title: "Reset Tournament",
          get open() {
            return resetModalOpen;
          },
          set open($$value) {
            resetModalOpen = $$value;
            $$settled = false;
          },
          children: ($$renderer4) => {
            $$renderer4.push(`<div class="space-y-4"><div class="bg-red-900/20 border border-red-500 text-red-400 px-4 py-3 rounded-lg"><p class="font-medium">Warning: This action will:</p> <ul class="list-disc list-inside mt-2 text-sm"><li>Delete all matches and bracket data</li> <li>Delete all teams</li> <li>Return the tournament to registration status</li></ul></div> <div class="space-y-3"><label class="flex items-center gap-3 cursor-pointer"><input type="checkbox"${attr("checked", resetKeepPlayers, true)} class="w-5 h-5 rounded bg-background border-slate-600"/> <div><span class="font-medium">Keep registered players</span> <p class="text-sm text-text-muted">Players stay registered but team assignments are removed</p></div></label> <label class="flex items-center gap-3 cursor-pointer"><input type="checkbox"${attr("checked", resetClearSeeds, true)} class="w-5 h-5 rounded bg-background border-slate-600"/> <div><span class="font-medium">Clear all seeds</span> <p class="text-sm text-text-muted">Remove seed numbers from all players</p></div></label></div> <div class="flex justify-end gap-3 pt-4 border-t border-slate-700">`);
            Button($$renderer4, {
              variant: "secondary",
              onclick: () => resetModalOpen = false,
              children: ($$renderer5) => {
                $$renderer5.push(`<!---->Cancel`);
              }
            });
            $$renderer4.push(`<!----> `);
            Button($$renderer4, {
              variant: "danger",
              onclick: handleReset,
              loading: resetting,
              children: ($$renderer5) => {
                $$renderer5.push(`<!---->Reset Tournament`);
              }
            });
            $$renderer4.push(`<!----></div></div>`);
          },
          $$slots: { default: true }
        });
        $$renderer3.push(`<!---->`);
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

export { _page as default };
//# sourceMappingURL=_page.svelte-BUs1xK0f.js.map
