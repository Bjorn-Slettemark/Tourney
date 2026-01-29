import { a8 as attr, a9 as attr_class, aa as stringify } from './index2-Czpw-q62.js';

function Button($$renderer, $$props) {
  let {
    type = "button",
    variant = "primary",
    size = "md",
    disabled = false,
    loading = false,
    class: className = "",
    onclick,
    children
  } = $$props;
  const variantClasses = {
    primary: "bg-primary text-white hover:bg-blue-600",
    secondary: "bg-surface text-text-primary hover:bg-slate-600 border border-slate-600",
    danger: "bg-red-600 text-white hover:bg-red-700",
    success: "bg-completed text-white hover:bg-green-600"
  };
  const sizeClasses = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2",
    lg: "px-6 py-3 text-lg"
  };
  $$renderer.push(`<button${attr("type", type)}${attr("disabled", disabled, true)}${attr_class(`rounded-lg font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2 ${stringify(variantClasses[variant])} ${stringify(sizeClasses[size])} ${stringify(className)}`)}>`);
  if (loading) {
    $$renderer.push("<!--[-->");
    $$renderer.push(`<svg class="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>`);
  } else {
    $$renderer.push("<!--[!-->");
  }
  $$renderer.push(`<!--]--> `);
  children($$renderer);
  $$renderer.push(`<!----></button>`);
}

export { Button as B };
//# sourceMappingURL=Button-Bo4I0D6y.js.map
