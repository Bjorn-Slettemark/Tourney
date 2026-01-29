import { ac as head, a7 as ensure_array_like, a9 as attr_class, aa as stringify, a8 as attr } from './index2-Czpw-q62.js';
import { C as Card } from './Card-CapUmzTf.js';
import { B as Button } from './Button-Bo4I0D6y.js';
import { I as Input } from './Input-6Zv19sDX.js';
import { M as Modal } from './Modal-CyiZ5QV8.js';
import { f as escape_html } from './context-hBREqJvE.js';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    let addStationOpen = false;
    let newName = "";
    let newLocation = "";
    let newGameTypes = "";
    let error = "";
    let success = "";
    async function handleAddStation() {
      if (!newName) {
        error = "Station name is required";
        return;
      }
      error = "";
      try {
        const gameTypesArray = newGameTypes.split(",").map((s) => s.trim()).filter((s) => s);
        const response = await fetch("/api/stations", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: newName,
            location: newLocation || null,
            game_types: gameTypesArray.length > 0 ? gameTypesArray : null
          })
        });
        const result = await response.json();
        if (!response.ok) {
          error = result.error || "Failed to add station";
          return;
        }
        window.location.reload();
      } catch (err) {
        error = "An error occurred. Please try again.";
      }
    }
    async function handleDeleteStation(stationId, stationName) {
      if (!confirm(`Delete station "${stationName}"? This cannot be undone.`)) {
        return;
      }
      error = "";
      success = "";
      try {
        const response = await fetch(`/api/stations/${stationId}`, { method: "DELETE" });
        const result = await response.json();
        if (!response.ok) {
          error = result.error || "Failed to delete station";
          return;
        }
        success = `Station "${stationName}" deleted`;
        window.location.reload();
      } catch (err) {
        error = "An error occurred. Please try again.";
      }
    }
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      head("1wp1p5a", $$renderer3, ($$renderer4) => {
        $$renderer4.title(($$renderer5) => {
          $$renderer5.push(`<title>Stations - Admin</title>`);
        });
      });
      $$renderer3.push(`<div><div class="flex items-center justify-between mb-6"><h1 class="text-3xl font-bold">Stations</h1> `);
      Button($$renderer3, {
        onclick: () => addStationOpen = true,
        children: ($$renderer4) => {
          $$renderer4.push(`<!---->+ Add Station`);
        }
      });
      $$renderer3.push(`<!----></div> `);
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
      $$renderer3.push(`<!--]--> <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"><!--[-->`);
      const each_array = ensure_array_like(data.stations);
      for (let $$index_1 = 0, $$length = each_array.length; $$index_1 < $$length; $$index_1++) {
        let station = each_array[$$index_1];
        Card($$renderer3, {
          children: ($$renderer4) => {
            $$renderer4.push(`<div class="flex items-start justify-between mb-2"><div><h3 class="font-semibold">${escape_html(station.name)}</h3> `);
            if (station.location) {
              $$renderer4.push("<!--[-->");
              $$renderer4.push(`<p class="text-sm text-text-muted">${escape_html(station.location)}</p>`);
            } else {
              $$renderer4.push("<!--[!-->");
            }
            $$renderer4.push(`<!--]--></div> <div class="flex items-center gap-2"><div${attr_class(`w-3 h-3 rounded-full ${stringify(station.is_available ? "bg-completed" : "bg-red-500")}`)}${attr("title", station.is_available ? "Available" : "In Use")}></div></div></div> `);
            if (station.game_types_parsed && station.game_types_parsed.length > 0) {
              $$renderer4.push("<!--[-->");
              $$renderer4.push(`<div class="flex flex-wrap gap-1 mb-3"><!--[-->`);
              const each_array_1 = ensure_array_like(station.game_types_parsed);
              for (let $$index = 0, $$length2 = each_array_1.length; $$index < $$length2; $$index++) {
                let gameType = each_array_1[$$index];
                $$renderer4.push(`<span class="px-2 py-1 bg-background rounded text-xs text-text-muted">${escape_html(gameType)}</span>`);
              }
              $$renderer4.push(`<!--]--></div>`);
            } else {
              $$renderer4.push("<!--[!-->");
            }
            $$renderer4.push(`<!--]--> <div class="pt-2 border-t border-slate-700">`);
            Button($$renderer4, {
              variant: "danger",
              size: "sm",
              onclick: () => handleDeleteStation(station.id, station.name),
              children: ($$renderer5) => {
                $$renderer5.push(`<!---->Delete`);
              }
            });
            $$renderer4.push(`<!----></div>`);
          }
        });
      }
      $$renderer3.push(`<!--]--></div> `);
      if (data.stations.length === 0) {
        $$renderer3.push("<!--[-->");
        Card($$renderer3, {
          class: "text-center py-12",
          children: ($$renderer4) => {
            $$renderer4.push(`<p class="text-text-muted">No stations configured</p>`);
          }
        });
      } else {
        $$renderer3.push("<!--[!-->");
      }
      $$renderer3.push(`<!--]--> `);
      Modal($$renderer3, {
        title: "Add Station",
        get open() {
          return addStationOpen;
        },
        set open($$value) {
          addStationOpen = $$value;
          $$settled = false;
        },
        children: ($$renderer4) => {
          $$renderer4.push(`<div class="space-y-4">`);
          Input($$renderer4, {
            label: "Station Name",
            placeholder: "e.g., PC-1",
            required: true,
            get value() {
              return newName;
            },
            set value($$value) {
              newName = $$value;
              $$settled = false;
            }
          });
          $$renderer4.push(`<!----> `);
          Input($$renderer4, {
            label: "Location",
            placeholder: "e.g., Computer Lab",
            get value() {
              return newLocation;
            },
            set value($$value) {
              newLocation = $$value;
              $$settled = false;
            }
          });
          $$renderer4.push(`<!----> `);
          Input($$renderer4, {
            label: "Game Types (comma-separated slugs)",
            placeholder: "e.g., cs2, fifa",
            get value() {
              return newGameTypes;
            },
            set value($$value) {
              newGameTypes = $$value;
              $$settled = false;
            }
          });
          $$renderer4.push(`<!----> <div class="flex justify-end gap-3">`);
          Button($$renderer4, {
            variant: "secondary",
            onclick: () => addStationOpen = false,
            children: ($$renderer5) => {
              $$renderer5.push(`<!---->Cancel`);
            }
          });
          $$renderer4.push(`<!----> `);
          Button($$renderer4, {
            onclick: handleAddStation,
            children: ($$renderer5) => {
              $$renderer5.push(`<!---->Add Station`);
            }
          });
          $$renderer4.push(`<!----></div></div>`);
        },
        $$slots: { default: true }
      });
      $$renderer3.push(`<!----></div>`);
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
//# sourceMappingURL=_page.svelte-B5TicHvy.js.map
