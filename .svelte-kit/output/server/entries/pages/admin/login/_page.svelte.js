import { a3 as head } from "../../../../chunks/index2.js";
import "@sveltejs/kit/internal";
import "../../../../chunks/exports.js";
import "../../../../chunks/utils.js";
import { e as escape_html } from "../../../../chunks/context.js";
import "clsx";
import "@sveltejs/kit/internal/server";
import "../../../../chunks/state.svelte.js";
import { B as Button } from "../../../../chunks/Button.js";
import { I as Input } from "../../../../chunks/Input.js";
import { C as Card } from "../../../../chunks/Card.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let username = "";
    let password = "";
    let loading = false;
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      head("18c6u1m", $$renderer3, ($$renderer4) => {
        $$renderer4.title(($$renderer5) => {
          $$renderer5.push(`<title>Admin Login - Tournament Brackets</title>`);
        });
      });
      $$renderer3.push(`<div class="min-h-screen flex items-center justify-center bg-background p-4">`);
      Card($$renderer3, {
        class: "w-full max-w-md",
        children: ($$renderer4) => {
          $$renderer4.push(`<div class="text-center mb-6"><span class="text-4xl">🎮</span> <h1 class="text-2xl font-bold mt-2">Admin Login</h1> <p class="text-text-muted mt-1">Tournament Bracket System</p></div> <form class="space-y-4">`);
          {
            $$renderer4.push("<!--[!-->");
          }
          $$renderer4.push(`<!--]--> `);
          Input($$renderer4, {
            label: "Username",
            name: "username",
            placeholder: "Enter username",
            required: true,
            get value() {
              return username;
            },
            set value($$value) {
              username = $$value;
              $$settled = false;
            }
          });
          $$renderer4.push(`<!----> `);
          Input($$renderer4, {
            type: "password",
            label: "Password",
            name: "password",
            placeholder: "Enter password",
            required: true,
            get value() {
              return password;
            },
            set value($$value) {
              password = $$value;
              $$settled = false;
            }
          });
          $$renderer4.push(`<!----> `);
          Button($$renderer4, {
            type: "submit",
            class: "w-full",
            loading,
            disabled: loading,
            children: ($$renderer5) => {
              $$renderer5.push(`<!---->${escape_html("Login")}`);
            }
          });
          $$renderer4.push(`<!----></form> <div class="mt-6 text-center"><a href="/" class="text-primary hover:underline text-sm">← Back to Home</a></div>`);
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
