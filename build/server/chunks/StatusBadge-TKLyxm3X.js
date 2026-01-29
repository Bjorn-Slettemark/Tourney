import { a9 as attr_class, aa as stringify } from './index2-Czpw-q62.js';
import { f as escape_html } from './context-hBREqJvE.js';

function StatusBadge($$renderer, $$props) {
  let { status, size = "md", class: className = "" } = $$props;
  const statusConfig = {
    live: {
      bg: "bg-live",
      text: "text-white",
      label: "LIVE",
      pulse: true
    },
    in_progress: {
      bg: "bg-live",
      text: "text-white",
      label: "LIVE",
      pulse: true
    },
    upcoming: { bg: "bg-upcoming", text: "text-white", label: "Upcoming" },
    registration: { bg: "bg-upcoming", text: "text-white", label: "Registration" },
    completed: { bg: "bg-completed", text: "text-white", label: "Completed" },
    pending: { bg: "bg-pending", text: "text-white", label: "Pending" },
    cancelled: { bg: "bg-red-800", text: "text-white", label: "Cancelled" }
  };
  const sizeClasses = { sm: "px-2 py-0.5 text-xs", md: "px-2.5 py-1 text-sm" };
  const config = statusConfig[status] || statusConfig.pending;
  $$renderer.push(`<span${attr_class(`inline-flex items-center gap-1.5 font-medium rounded ${stringify(config.bg)} ${stringify(config.text)} ${stringify(sizeClasses[size])} ${stringify(className)}`)}>`);
  if (config.pulse) {
    $$renderer.push("<!--[-->");
    $$renderer.push(`<span class="relative flex h-2 w-2"><span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span> <span class="relative inline-flex rounded-full h-2 w-2 bg-white"></span></span>`);
  } else {
    $$renderer.push("<!--[!-->");
  }
  $$renderer.push(`<!--]--> ${escape_html(config.label)}</span>`);
}

export { StatusBadge as S };
//# sourceMappingURL=StatusBadge-TKLyxm3X.js.map
