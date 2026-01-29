import { a9 as attr_class, aa as stringify, a8 as attr, ad as bind_props } from './index2-Czpw-q62.js';
import { f as escape_html } from './context-hBREqJvE.js';

function Select($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      name = "",
      value = "",
      disabled = false,
      required = false,
      label = "",
      error = "",
      class: className = "",
      onchange,
      children
    } = $$props;
    $$renderer2.push(`<div${attr_class(`w-full ${stringify(className)}`)}>`);
    if (label) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<label${attr("for", name)} class="block text-sm font-medium text-text-muted mb-1">${escape_html(label)} `);
      if (required) {
        $$renderer2.push("<!--[-->");
        $$renderer2.push(`<span class="text-red-500">*</span>`);
      } else {
        $$renderer2.push("<!--[!-->");
      }
      $$renderer2.push(`<!--]--></label>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--> `);
    $$renderer2.select(
      {
        name,
        id: name,
        disabled,
        required,
        value,
        onchange,
        class: `w-full px-3 py-2 bg-background border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent ${stringify(error ? "border-red-500" : "border-slate-600")}`
      },
      ($$renderer3) => {
        children($$renderer3);
        $$renderer3.push(`<!---->`);
      },
      void 0,
      void 0,
      void 0,
      void 0,
      true
    );
    $$renderer2.push(` `);
    if (error) {
      $$renderer2.push("<!--[-->");
      $$renderer2.push(`<p class="mt-1 text-sm text-red-500">${escape_html(error)}</p>`);
    } else {
      $$renderer2.push("<!--[!-->");
    }
    $$renderer2.push(`<!--]--></div>`);
    bind_props($$props, { value });
  });
}

export { Select as S };
//# sourceMappingURL=Select-DlVL2e86.js.map
