import { a3 as head, _ as ensure_array_like } from "../../../../chunks/index2.js";
import { C as Card } from "../../../../chunks/Card.js";
import { I as Input } from "../../../../chunks/Input.js";
import { e as escape_html } from "../../../../chunks/context.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    let searchQuery = "";
    const filteredPlayers = searchQuery ? data.players?.filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.nickname.toLowerCase().includes(searchQuery.toLowerCase())) : data.players;
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      head("vufh1h", $$renderer3, ($$renderer4) => {
        $$renderer4.title(($$renderer5) => {
          $$renderer5.push(`<title>Players - Admin</title>`);
        });
      });
      $$renderer3.push(`<div><h1 class="text-3xl font-bold mb-6">All Players</h1> `);
      Card($$renderer3, {
        class: "mb-6",
        children: ($$renderer4) => {
          Input($$renderer4, {
            placeholder: "Search players...",
            get value() {
              return searchQuery;
            },
            set value($$value) {
              searchQuery = $$value;
              $$settled = false;
            }
          });
        }
      });
      $$renderer3.push(`<!----> `);
      Card($$renderer3, {
        children: ($$renderer4) => {
          if (filteredPlayers && filteredPlayers.length > 0) {
            $$renderer4.push("<!--[-->");
            $$renderer4.push(`<div class="overflow-x-auto"><table class="w-full"><thead><tr class="border-b border-slate-700"><th class="text-left py-3 px-4 text-text-muted font-medium">Nickname</th><th class="text-left py-3 px-4 text-text-muted font-medium">Full Name</th><th class="text-left py-3 px-4 text-text-muted font-medium">Registered</th><th class="text-left py-3 px-4 text-text-muted font-medium">Tournaments</th></tr></thead><tbody><!--[-->`);
            const each_array = ensure_array_like(filteredPlayers);
            for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
              let player = each_array[$$index];
              $$renderer4.push(`<tr class="border-b border-slate-700/50 hover:bg-slate-800/50"><td class="py-3 px-4 font-medium">${escape_html(player.nickname)}</td><td class="py-3 px-4 text-text-muted">${escape_html(player.name)}</td><td class="py-3 px-4 text-text-muted">${escape_html(new Date(player.created_at).toLocaleDateString())}</td><td class="py-3 px-4 text-text-muted">${escape_html(player.tournament_count)}</td></tr>`);
            }
            $$renderer4.push(`<!--]--></tbody></table></div>`);
          } else {
            $$renderer4.push("<!--[!-->");
            $$renderer4.push(`<p class="text-text-muted text-center py-8">No players found</p>`);
          }
          $$renderer4.push(`<!--]-->`);
        }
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
export {
  _page as default
};
