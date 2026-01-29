import { a6 as store_get, ac as head, a8 as attr, aa as stringify, ab as unsubscribe_stores, a7 as ensure_array_like } from './index2-Czpw-q62.js';
import { C as Card } from './Card-CapUmzTf.js';
import { B as Button } from './Button-Bo4I0D6y.js';
import { S as StatusBadge } from './StatusBadge-TKLyxm3X.js';
import { p as page } from './stores-C2yiFTfL.js';
import { f as escape_html } from './context-hBREqJvE.js';
import './exports-CA5lG8jS.js';
import './state.svelte-d4oL03t4.js';

function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    var $$store_subs;
    const playerName = store_get($$store_subs ??= {}, "$page", page).url.searchParams.get("name") || "";
    const playerNickname = store_get($$store_subs ??= {}, "$page", page).url.searchParams.get("nickname") || "";
    const tournamentNames = store_get($$store_subs ??= {}, "$page", page).url.searchParams.get("tournaments")?.split(",").filter(Boolean) || [];
    head("1poxt01", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Registration Complete - Tournament Brackets</title>`);
      });
    });
    $$renderer2.push(`<div class="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12"><div class="text-center mb-8"><div class="inline-flex items-center justify-center w-24 h-24 bg-completed/20 rounded-full mb-6"><svg class="w-12 h-12 text-completed" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg></div> <h1 class="text-4xl font-bold text-completed mb-2">Registration Complete!</h1> <p class="text-xl text-text-muted">You're all set for the tournament</p></div> `);
    Card($$renderer2, {
      class: "mb-6",
      children: ($$renderer3) => {
        $$renderer3.push(`<h2 class="text-lg font-semibold mb-4">Your Information</h2> <div class="bg-background rounded-lg p-4"><div class="grid grid-cols-2 gap-4"><div><p class="text-sm text-text-muted">Full Name</p> <p class="font-medium text-lg">${escape_html(playerName)}</p></div> <div><p class="text-sm text-text-muted">Display Name</p> <p class="font-medium text-lg text-primary">${escape_html(playerNickname)}</p></div></div></div>`);
      }
    });
    $$renderer2.push(`<!----> `);
    Card($$renderer2, {
      class: "mb-8",
      children: ($$renderer3) => {
        $$renderer3.push(`<h2 class="text-lg font-semibold mb-4">Registered Tournaments (${escape_html(tournamentNames.length)})</h2> `);
        if (tournamentNames.length > 0) {
          $$renderer3.push("<!--[-->");
          $$renderer3.push(`<div class="space-y-2"><!--[-->`);
          const each_array = ensure_array_like(tournamentNames);
          for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
            let tournament = each_array[$$index];
            $$renderer3.push(`<div class="flex items-center gap-3 bg-background rounded-lg p-3"><div class="w-8 h-8 bg-completed/20 rounded-full flex items-center justify-center"><svg class="w-4 h-4 text-completed" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path></svg></div> <span class="font-medium">${escape_html(tournament)}</span> `);
            StatusBadge($$renderer3, { status: "registration", size: "sm" });
            $$renderer3.push(`<!----></div>`);
          }
          $$renderer3.push(`<!--]--></div>`);
        } else {
          $$renderer3.push("<!--[!-->");
          $$renderer3.push(`<p class="text-text-muted">No tournaments registered</p>`);
        }
        $$renderer3.push(`<!--]-->`);
      }
    });
    $$renderer2.push(`<!----> `);
    Card($$renderer2, {
      class: "mb-8 border-2 border-primary/30 bg-primary/5",
      children: ($$renderer3) => {
        $$renderer3.push(`<h2 class="text-lg font-semibold mb-3">What's Next?</h2> <ul class="space-y-2 text-text-muted"><li class="flex items-start gap-2"><span class="text-primary mt-1">1.</span> <span>Wait for the tournament to start - you'll see it on the main display</span></li> <li class="flex items-start gap-2"><span class="text-primary mt-1">2.</span> <span>Check your schedule anytime using your nickname: <span class="text-primary font-medium">${escape_html(playerNickname)}</span></span></li> <li class="flex items-start gap-2"><span class="text-primary mt-1">3.</span> <span>When your match is called, head to the assigned station</span></li></ul>`);
      }
    });
    $$renderer2.push(`<!----> <div class="flex flex-col sm:flex-row gap-4 justify-center"><a${attr("href", `/schedule?nickname=${stringify(encodeURIComponent(playerNickname))}`)}>`);
    Button($$renderer2, {
      size: "lg",
      class: "w-full sm:w-auto",
      children: ($$renderer3) => {
        $$renderer3.push(`<!---->View My Schedule`);
      }
    });
    $$renderer2.push(`<!----></a> <a href="/tournaments">`);
    Button($$renderer2, {
      variant: "secondary",
      size: "lg",
      class: "w-full sm:w-auto",
      children: ($$renderer3) => {
        $$renderer3.push(`<!---->Browse Tournaments`);
      }
    });
    $$renderer2.push(`<!----></a> <a href="/signup">`);
    Button($$renderer2, {
      variant: "secondary",
      size: "lg",
      class: "w-full sm:w-auto",
      children: ($$renderer3) => {
        $$renderer3.push(`<!---->Register for More`);
      }
    });
    $$renderer2.push(`<!----></a></div> <p class="text-center text-sm text-text-muted mt-8">Remember your nickname: <span class="font-bold text-primary">${escape_html(playerNickname)}</span> - 
		you'll need it to check your schedule!</p></div>`);
    if ($$store_subs) unsubscribe_stores($$store_subs);
  });
}

export { _page as default };
//# sourceMappingURL=_page.svelte-wR5UYFOa.js.map
