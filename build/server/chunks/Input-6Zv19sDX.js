import { a9 as attr_class, aa as stringify, a8 as attr, ad as bind_props } from './index2-Czpw-q62.js';
import { f as escape_html } from './context-hBREqJvE.js';

function Input($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      type = "text",
      name = "",
      placeholder = "",
      value = "",
      disabled = false,
      required = false,
      label = "",
      error = "",
      class: className = "",
      oninput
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
    $$renderer2.push(`<!--]--> <input${attr("type", type)}${attr("name", name)}${attr("id", name)}${attr("placeholder", placeholder)}${attr("disabled", disabled, true)}${attr("required", required, true)}${attr("value", value)}${attr_class(`w-full px-3 py-2 bg-background border rounded-lg text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent ${stringify(error ? "border-red-500" : "border-slate-600")}`)}/> `);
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

export { Input as I };
//# sourceMappingURL=Input-6Zv19sDX.js.map
