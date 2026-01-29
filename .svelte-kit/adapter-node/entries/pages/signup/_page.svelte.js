import { a3 as head, _ as ensure_array_like, $ as attr, a0 as attr_class, a1 as stringify } from "../../../chunks/index2.js";
import "@sveltejs/kit/internal";
import "../../../chunks/exports.js";
import "../../../chunks/utils.js";
import "@sveltejs/kit/internal/server";
import "../../../chunks/state.svelte.js";
import { C as Card } from "../../../chunks/Card.js";
import { I as Input } from "../../../chunks/Input.js";
import { B as Button } from "../../../chunks/Button.js";
import { S as StatusBadge } from "../../../chunks/StatusBadge.js";
import { e as escape_html } from "../../../chunks/context.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    let name = "";
    let nickname = "";
    let selectedTournaments = [];
    let loading = false;
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      head("kmqcod", $$renderer3, ($$renderer4) => {
        $$renderer4.title(($$renderer5) => {
          $$renderer5.push(`<title>Sign Up - Tournament Brackets</title>`);
        });
      });
      $$renderer3.push(`<div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8"><h1 class="text-3xl font-bold mb-6">Tournament Sign Up</h1> <form>`);
      Card($$renderer3, {
        class: "mb-6",
        children: ($$renderer4) => {
          $$renderer4.push(`<h2 class="text-xl font-semibold mb-4">Your Information</h2> `);
          {
            $$renderer4.push("<!--[!-->");
          }
          $$renderer4.push(`<!--]--> <div class="grid grid-cols-1 md:grid-cols-2 gap-4">`);
          Input($$renderer4, {
            label: "Full Name",
            name: "name",
            placeholder: "Your full name",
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
          Input($$renderer4, {
            label: "Nickname",
            name: "nickname",
            placeholder: "Display name on brackets",
            required: true,
            get value() {
              return nickname;
            },
            set value($$value) {
              nickname = $$value;
              $$settled = false;
            }
          });
          $$renderer4.push(`<!----></div>`);
        }
      });
      $$renderer3.push(`<!----> `);
      Card($$renderer3, {
        class: "mb-6",
        children: ($$renderer4) => {
          $$renderer4.push(`<h2 class="text-xl font-semibold mb-4">Select Tournament(s)</h2> `);
          if (data.tournaments && data.tournaments.length > 0) {
            $$renderer4.push("<!--[-->");
            $$renderer4.push(`<div class="space-y-3"><!--[-->`);
            const each_array = ensure_array_like(data.tournaments);
            for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
              let tournament = each_array[$$index];
              const isFull = tournament.max_players && tournament.player_count >= tournament.max_players;
              $$renderer4.push(`<button type="button"${attr("disabled", isFull, true)}${attr_class(`w-full text-left p-4 rounded-lg border-2 transition-all ${stringify(selectedTournaments.includes(tournament.id) ? "border-primary bg-primary/10" : "border-slate-600 hover:border-slate-500")} ${stringify(isFull ? "opacity-50 cursor-not-allowed" : "")}`)}><div class="flex items-start justify-between"><div><div class="font-semibold">${escape_html(tournament.name)}</div> <div class="text-sm text-text-muted">${escape_html(tournament.game_name)} • ${escape_html(tournament.format.replace("_", " "))} • Best of
										${escape_html(tournament.best_of)}</div> <div class="text-sm text-text-muted mt-1">${escape_html(tournament.player_count)}/${escape_html(tournament.max_players || "∞")} players</div></div> <div class="flex items-center gap-2">`);
              if (isFull) {
                $$renderer4.push("<!--[-->");
                $$renderer4.push(`<span class="text-red-400 text-sm">FULL</span>`);
              } else {
                $$renderer4.push("<!--[!-->");
                StatusBadge($$renderer4, { status: "registration", size: "sm" });
              }
              $$renderer4.push(`<!--]--> `);
              if (selectedTournaments.includes(tournament.id)) {
                $$renderer4.push("<!--[-->");
                $$renderer4.push(`<span class="text-primary">✓</span>`);
              } else {
                $$renderer4.push("<!--[!-->");
              }
              $$renderer4.push(`<!--]--></div></div></button>`);
            }
            $$renderer4.push(`<!--]--></div>`);
          } else {
            $$renderer4.push("<!--[!-->");
            $$renderer4.push(`<p class="text-text-muted text-center py-8">No tournaments are currently accepting registrations</p>`);
          }
          $$renderer4.push(`<!--]-->`);
        }
      });
      $$renderer3.push(`<!----> `);
      Button($$renderer3, {
        type: "submit",
        class: "w-full",
        size: "lg",
        loading,
        disabled: loading,
        children: ($$renderer4) => {
          $$renderer4.push(`<!---->${escape_html("Register for Selected Tournaments")}`);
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
