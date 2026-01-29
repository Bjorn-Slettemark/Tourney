import { a9 as attr_class, aa as stringify } from './index2-Czpw-q62.js';

function Card($$renderer, $$props) {
  let { class: className = "", padding = "md", children } = $$props;
  const paddingClasses = { none: "", sm: "p-3", md: "p-4", lg: "p-6" };
  $$renderer.push(`<div${attr_class(`bg-surface rounded-xl shadow-lg ${stringify(paddingClasses[padding])} ${stringify(className)}`)}>`);
  children($$renderer);
  $$renderer.push(`<!----></div>`);
}

export { Card as C };
//# sourceMappingURL=Card-CapUmzTf.js.map
