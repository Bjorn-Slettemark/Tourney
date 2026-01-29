import { a3 as head, $ as attr, a1 as stringify, _ as ensure_array_like } from "../../../../../../chunks/index2.js";
import { C as Card } from "../../../../../../chunks/Card.js";
import { B as Button } from "../../../../../../chunks/Button.js";
import { I as Input } from "../../../../../../chunks/Input.js";
import { M as Modal } from "../../../../../../chunks/Modal.js";
import { e as escape_html } from "../../../../../../chunks/context.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    let addPlayerOpen = false;
    let searchQuery = "";
    let searchResults = [];
    let searching = false;
    let error = "";
    let success = "";
    let editingSeeds = false;
    let seedEdits = {};
    async function searchPlayers() {
      if (searchQuery.length < 2) {
        searchResults = [];
        return;
      }
      searching = true;
      try {
        const response = await fetch(`/api/players?search=${encodeURIComponent(searchQuery)}`);
        const data2 = await response.json();
        searchResults = data2.players || [];
      } catch (err) {
        console.error("Search error:", err);
      } finally {
        searching = false;
      }
    }
    async function addPlayer(playerId) {
      error = "";
      try {
        const response = await fetch(`/api/tournaments/${data.tournament?.id}/signup`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ player_id: playerId })
        });
        const result = await response.json();
        if (!response.ok) {
          error = result.error || "Failed to add player";
          return;
        }
        window.location.reload();
      } catch (err) {
        error = "An error occurred. Please try again.";
      }
    }
    async function removePlayer(playerId) {
      if (!confirm("Remove this player from the tournament?")) return;
      try {
        const response = await fetch(`/api/tournaments/${data.tournament?.id}/signup`, {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ player_id: playerId })
        });
        if (!response.ok) {
          const result = await response.json();
          error = result.error || "Failed to remove player";
          return;
        }
        window.location.reload();
      } catch (err) {
        error = "An error occurred. Please try again.";
      }
    }
    function startEditingSeeds() {
      editingSeeds = true;
      seedEdits = {};
      for (const player of data.players || []) {
        seedEdits[player.player_id] = player.seed || null;
      }
    }
    function cancelEditingSeeds() {
      editingSeeds = false;
      seedEdits = {};
    }
    async function saveSeeds() {
      error = "";
      const playerSeeds = Object.entries(seedEdits).filter(([_, seed]) => seed !== null).map(([playerId, seed]) => ({ playerId: parseInt(playerId), seed }));
      try {
        const response = await fetch(`/api/admin/tournaments/${data.tournament?.id}/seeds`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ playerSeeds })
        });
        const result = await response.json();
        if (!response.ok) {
          error = result.error || "Failed to save seeds";
          return;
        }
        success = "Seeds saved successfully!";
        editingSeeds = false;
        window.location.reload();
      } catch (err) {
        error = "An error occurred. Please try again.";
      }
    }
    async function clearAllSeeds() {
      if (!confirm("Clear all player seeds?")) return;
      error = "";
      try {
        const response = await fetch(`/api/admin/tournaments/${data.tournament?.id}/seeds`, { method: "DELETE" });
        const result = await response.json();
        if (!response.ok) {
          error = result.error || "Failed to clear seeds";
          return;
        }
        success = "Seeds cleared!";
        window.location.reload();
      } catch (err) {
        error = "An error occurred. Please try again.";
      }
    }
    function autoSeedByRegistration() {
      const players = data.players || [];
      seedEdits = {};
      players.forEach((player, index) => {
        seedEdits[player.player_id] = index + 1;
      });
    }
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      head("1jml8fs", $$renderer3, ($$renderer4) => {
        $$renderer4.title(($$renderer5) => {
          $$renderer5.push(`<title>Players - ${escape_html(data.tournament?.name || "Tournament")} - Admin</title>`);
        });
      });
      if (data.tournament) {
        $$renderer3.push("<!--[-->");
        $$renderer3.push(`<div><div class="flex items-center justify-between mb-6"><div><h1 class="text-3xl font-bold">${escape_html(data.tournament.name)}</h1> <p class="text-text-muted">Player Management</p></div> <div class="flex gap-2"><a${attr("href", `/admin/tournaments/${stringify(data.tournament.id)}`)}>`);
        Button($$renderer3, {
          variant: "secondary",
          children: ($$renderer4) => {
            $$renderer4.push(`<!---->Back to Tournament`);
          }
        });
        $$renderer3.push(`<!----></a> `);
        if (data.tournament.status === "registration") {
          $$renderer3.push("<!--[-->");
          Button($$renderer3, {
            onclick: () => addPlayerOpen = true,
            children: ($$renderer4) => {
              $$renderer4.push(`<!---->+ Add Player`);
            }
          });
        } else {
          $$renderer3.push("<!--[!-->");
        }
        $$renderer3.push(`<!--]--></div></div> `);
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
        if (data.teams && data.teams.length > 0) {
          $$renderer3.push("<!--[-->");
          Card($$renderer3, {
            class: "mb-6",
            children: ($$renderer4) => {
              $$renderer4.push(`<h2 class="text-lg font-semibold mb-4">Teams (${escape_html(data.teams.length)})</h2> <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"><!--[-->`);
              const each_array = ensure_array_like(data.teams);
              for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
                let team = each_array[$$index];
                $$renderer4.push(`<div class="bg-background rounded-lg p-4"><div class="flex items-center justify-between mb-2"><span class="font-medium">${escape_html(team.name)}</span> `);
                if (team.seed) {
                  $$renderer4.push("<!--[-->");
                  $$renderer4.push(`<span class="text-sm text-text-muted">Seed #${escape_html(team.seed)}</span>`);
                } else {
                  $$renderer4.push("<!--[!-->");
                }
                $$renderer4.push(`<!--]--></div> `);
                if (team.member_names) {
                  $$renderer4.push("<!--[-->");
                  $$renderer4.push(`<p class="text-sm text-text-muted">${escape_html(team.member_names)}</p>`);
                } else {
                  $$renderer4.push("<!--[!-->");
                }
                $$renderer4.push(`<!--]--></div>`);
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
            $$renderer4.push(`<div class="flex items-center justify-between mb-4"><h2 class="text-lg font-semibold">Registered Players (${escape_html(data.players?.length || 0)})</h2> `);
            if (data.players && data.players.length > 0 && data.tournament.status === "registration") {
              $$renderer4.push("<!--[-->");
              $$renderer4.push(`<div class="flex gap-2">`);
              if (editingSeeds) {
                $$renderer4.push("<!--[-->");
                Button($$renderer4, {
                  size: "sm",
                  variant: "secondary",
                  onclick: autoSeedByRegistration,
                  children: ($$renderer5) => {
                    $$renderer5.push(`<!---->Auto-Seed`);
                  }
                });
                $$renderer4.push(`<!----> `);
                Button($$renderer4, {
                  size: "sm",
                  variant: "secondary",
                  onclick: cancelEditingSeeds,
                  children: ($$renderer5) => {
                    $$renderer5.push(`<!---->Cancel`);
                  }
                });
                $$renderer4.push(`<!----> `);
                Button($$renderer4, {
                  size: "sm",
                  onclick: saveSeeds,
                  children: ($$renderer5) => {
                    $$renderer5.push(`<!---->Save Seeds`);
                  }
                });
                $$renderer4.push(`<!---->`);
              } else {
                $$renderer4.push("<!--[!-->");
                Button($$renderer4, {
                  size: "sm",
                  variant: "secondary",
                  onclick: startEditingSeeds,
                  children: ($$renderer5) => {
                    $$renderer5.push(`<!---->Edit Seeds`);
                  }
                });
                $$renderer4.push(`<!----> `);
                Button($$renderer4, {
                  size: "sm",
                  variant: "secondary",
                  onclick: clearAllSeeds,
                  children: ($$renderer5) => {
                    $$renderer5.push(`<!---->Clear Seeds`);
                  }
                });
                $$renderer4.push(`<!---->`);
              }
              $$renderer4.push(`<!--]--></div>`);
            } else {
              $$renderer4.push("<!--[!-->");
            }
            $$renderer4.push(`<!--]--></div> `);
            if (data.players && data.players.length > 0) {
              $$renderer4.push("<!--[-->");
              $$renderer4.push(`<div class="space-y-2"><!--[-->`);
              const each_array_1 = ensure_array_like(data.players);
              for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
                let player = each_array_1[$$index_1];
                $$renderer4.push(`<div class="flex items-center justify-between bg-background rounded-lg p-3"><div class="flex items-center gap-3">`);
                if (editingSeeds) {
                  $$renderer4.push("<!--[-->");
                  $$renderer4.push(`<input type="number" min="1" placeholder="#"${attr("value", seedEdits[player.player_id] || "")} class="w-16 px-2 py-1 bg-surface border border-slate-600 rounded text-center text-sm"/>`);
                } else {
                  $$renderer4.push("<!--[!-->");
                  if (player.seed) {
                    $$renderer4.push("<!--[-->");
                    $$renderer4.push(`<span class="w-8 h-8 flex items-center justify-center bg-primary/20 text-primary rounded-full text-sm font-bold">${escape_html(player.seed)}</span>`);
                  } else {
                    $$renderer4.push("<!--[!-->");
                    $$renderer4.push(`<span class="w-8 h-8 flex items-center justify-center bg-slate-700 text-text-muted rounded-full text-sm">-</span>`);
                  }
                  $$renderer4.push(`<!--]-->`);
                }
                $$renderer4.push(`<!--]--> <div><span class="font-medium">${escape_html(player.player_nickname)}</span> <span class="text-sm text-text-muted ml-2">(${escape_html(player.player_name)})</span> `);
                if (player.team_name) {
                  $$renderer4.push("<!--[-->");
                  $$renderer4.push(`<span class="text-sm text-primary ml-2">• ${escape_html(player.team_name)}</span>`);
                } else {
                  $$renderer4.push("<!--[!-->");
                }
                $$renderer4.push(`<!--]--></div></div> <div class="flex items-center gap-2">`);
                if (data.tournament.status === "registration" && !editingSeeds) {
                  $$renderer4.push("<!--[-->");
                  Button($$renderer4, {
                    variant: "danger",
                    size: "sm",
                    onclick: () => removePlayer(player.player_id),
                    children: ($$renderer5) => {
                      $$renderer5.push(`<!---->Remove`);
                    }
                  });
                } else {
                  $$renderer4.push("<!--[!-->");
                }
                $$renderer4.push(`<!--]--></div></div>`);
              }
              $$renderer4.push(`<!--]--></div>`);
            } else {
              $$renderer4.push("<!--[!-->");
              $$renderer4.push(`<p class="text-text-muted text-center py-8">No players registered yet</p>`);
            }
            $$renderer4.push(`<!--]-->`);
          }
        });
        $$renderer3.push(`<!----> `);
        Modal($$renderer3, {
          title: "Add Player",
          get open() {
            return addPlayerOpen;
          },
          set open($$value) {
            addPlayerOpen = $$value;
            $$settled = false;
          },
          children: ($$renderer4) => {
            $$renderer4.push(`<div class="space-y-4">`);
            Input($$renderer4, {
              placeholder: "Search by name or nickname...",
              oninput: searchPlayers,
              get value() {
                return searchQuery;
              },
              set value($$value) {
                searchQuery = $$value;
                $$settled = false;
              }
            });
            $$renderer4.push(`<!----> `);
            if (searching) {
              $$renderer4.push("<!--[-->");
              $$renderer4.push(`<p class="text-text-muted text-center">Searching...</p>`);
            } else {
              $$renderer4.push("<!--[!-->");
              if (searchResults.length > 0) {
                $$renderer4.push("<!--[-->");
                $$renderer4.push(`<div class="space-y-2 max-h-64 overflow-y-auto"><!--[-->`);
                const each_array_2 = ensure_array_like(searchResults);
                for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
                  let player = each_array_2[$$index_2];
                  const alreadyAdded = data.players?.some((p) => p.player_id === player.id);
                  $$renderer4.push(`<div class="flex items-center justify-between bg-background rounded-lg p-3"><div><span class="font-medium">${escape_html(player.nickname)}</span> <span class="text-sm text-text-muted ml-2">(${escape_html(player.name)})</span></div> `);
                  if (alreadyAdded) {
                    $$renderer4.push("<!--[-->");
                    $$renderer4.push(`<span class="text-sm text-text-muted">Already added</span>`);
                  } else {
                    $$renderer4.push("<!--[!-->");
                    Button($$renderer4, {
                      size: "sm",
                      onclick: () => addPlayer(player.id),
                      children: ($$renderer5) => {
                        $$renderer5.push(`<!---->Add`);
                      }
                    });
                  }
                  $$renderer4.push(`<!--]--></div>`);
                }
                $$renderer4.push(`<!--]--></div>`);
              } else {
                $$renderer4.push("<!--[!-->");
                if (searchQuery.length >= 2) {
                  $$renderer4.push("<!--[-->");
                  $$renderer4.push(`<p class="text-text-muted text-center">No players found</p>`);
                } else {
                  $$renderer4.push("<!--[!-->");
                  $$renderer4.push(`<p class="text-text-muted text-center">Type at least 2 characters to search</p>`);
                }
                $$renderer4.push(`<!--]-->`);
              }
              $$renderer4.push(`<!--]-->`);
            }
            $$renderer4.push(`<!--]--></div>`);
          },
          $$slots: { default: true }
        });
        $$renderer3.push(`<!----></div>`);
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
