import { f as escape_html, w as getContext } from './context-hBREqJvE.js';
import './state.svelte-d4oL03t4.js';
import { s as stores } from './client-DjTto3iB.js';
import './exports-CA5lG8jS.js';
import './index-oRGl9_hv.js';

({
  check: stores.updated.check
});
function context() {
  return getContext("__request__");
}
const page$1 = {
  get error() {
    return context().page.error;
  },
  get status() {
    return context().page.status;
  }
};
const page = page$1;
function Error$1($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    $$renderer2.push(`<h1>${escape_html(page.status)}</h1> <p>${escape_html(page.error?.message)}</p>`);
  });
}

export { Error$1 as default };
//# sourceMappingURL=error.svelte-CP_7UkW8.js.map
