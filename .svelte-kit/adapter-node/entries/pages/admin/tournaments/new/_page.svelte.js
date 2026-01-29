import { a3 as head, _ as ensure_array_like } from "../../../../../chunks/index2.js";
import "@sveltejs/kit/internal";
import "../../../../../chunks/exports.js";
import "../../../../../chunks/utils.js";
import { e as escape_html } from "../../../../../chunks/context.js";
import "clsx";
import "@sveltejs/kit/internal/server";
import "../../../../../chunks/state.svelte.js";
import { C as Card } from "../../../../../chunks/Card.js";
import { B as Button } from "../../../../../chunks/Button.js";
import { I as Input } from "../../../../../chunks/Input.js";
import { S as Select } from "../../../../../chunks/Select.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    let name = "";
    let game_id = "";
    let format = "single_elim";
    let team_size = 1;
    let best_of = 1;
    let max_players = "";
    let description = "";
    let rules = "";
    let scheduled_start = "";
    let loading = false;
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      head("qq35qq", $$renderer3, ($$renderer4) => {
        $$renderer4.title(($$renderer5) => {
          $$renderer5.push(`<title>Create Tournament - Admin</title>`);
        });
      });
      $$renderer3.push(`<div class="max-w-2xl"><h1 class="text-3xl font-bold mb-6">Create Tournament</h1> <form>`);
      Card($$renderer3, {
        class: "space-y-4",
        children: ($$renderer4) => {
          {
            $$renderer4.push("<!--[!-->");
          }
          $$renderer4.push(`<!--]--> `);
          Input($$renderer4, {
            label: "Tournament Name",
            name: "name",
            required: true,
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
            label: "Game",
            name: "game_id",
            required: true,
            get value() {
              return game_id;
            },
            set value($$value) {
              game_id = $$value;
              $$settled = false;
            },
            children: ($$renderer5) => {
              $$renderer5.option({ value: "" }, ($$renderer6) => {
                $$renderer6.push(`Select a game...`);
              });
              $$renderer5.push(` <!--[-->`);
              const each_array = ensure_array_like(data.games);
              for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
                let game = each_array[$$index];
                $$renderer5.option({ value: game.id }, ($$renderer6) => {
                  $$renderer6.push(`${escape_html(game.name)}`);
                });
              }
              $$renderer5.push(`<!--]-->`);
            },
            $$slots: { default: true }
          });
          $$renderer4.push(`<!----> `);
          Select($$renderer4, {
            label: "Format",
            name: "format",
            required: true,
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
            name: "team_size",
            required: true,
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
            name: "best_of",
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
            label: "Max Players (optional)",
            name: "max_players",
            placeholder: "Leave empty for unlimited",
            get value() {
              return max_players;
            },
            set value($$value) {
              max_players = $$value;
              $$settled = false;
            }
          });
          $$renderer4.push(`<!----> `);
          Input($$renderer4, {
            type: "datetime-local",
            label: "Scheduled Start (optional)",
            name: "scheduled_start",
            get value() {
              return scheduled_start;
            },
            set value($$value) {
              scheduled_start = $$value;
              $$settled = false;
            }
          });
          $$renderer4.push(`<!----> <div><label for="description" class="block text-sm font-medium text-text-muted mb-1">Description (optional)</label> <textarea id="description" name="description" rows="3" class="input" placeholder="Tournament description...">`);
          const $$body = escape_html(description);
          if ($$body) {
            $$renderer4.push(`${$$body}`);
          }
          $$renderer4.push(`</textarea></div> <div><label for="rules" class="block text-sm font-medium text-text-muted mb-1">Rules (optional)</label> <textarea id="rules" name="rules" rows="3" class="input" placeholder="Tournament rules...">`);
          const $$body_1 = escape_html(rules);
          if ($$body_1) {
            $$renderer4.push(`${$$body_1}`);
          }
          $$renderer4.push(`</textarea></div> <div class="flex justify-end gap-3 pt-4"><a href="/admin/tournaments">`);
          Button($$renderer4, {
            type: "button",
            variant: "secondary",
            children: ($$renderer5) => {
              $$renderer5.push(`<!---->Cancel`);
            }
          });
          $$renderer4.push(`<!----></a> `);
          Button($$renderer4, {
            type: "submit",
            loading,
            children: ($$renderer5) => {
              $$renderer5.push(`<!---->Create Tournament`);
            }
          });
          $$renderer4.push(`<!----></div>`);
        }
      });
      $$renderer3.push(`<!----></form></div>`);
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
