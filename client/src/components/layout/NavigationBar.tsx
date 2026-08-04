import { NavLink } from "react-router-dom";
import { TOOLS } from "@constants/tools";
import type { ExtraNavLink } from "@constants/navigation";
import { cn } from "@utils/cn";
import type { ToolDefinition } from "@app-types/tool";

/**
 * NavigationBar — shared Pattern Component for moving between the five
 * tools, plus any extra static links (currently Docs/FAQs) that belong
 * in the same nav row/drawer.
 *
 * Deliberately layout-agnostic (no header chrome, no positioning) so
 * the Header/navbar can reuse the exact same component in two contexts
 * without duplicating markup or logic:
 *   - `orientation="horizontal"` — the inline row shown on desktop
 *   - `orientation="vertical"`   — the stacked list shown in the mobile
 *                                   drawer
 *
 * Tool links read entirely from the TOOLS registry, so a sixth tool
 * added in a future version appears here automatically. `extraLinks`
 * renders after the tool links with the same visual language, but as
 * plain anchors rather than routed links (Docs/FAQs aren't routes).
 */

export interface NavigationBarProps {
  orientation?: "horizontal" | "vertical";
  /** Called after a link is activated — used by the mobile drawer to close itself. */
  onNavigate?: () => void;
  /** Additional, non-route links (e.g. Docs, FAQs) rendered after the tool links. */
  extraLinks?: readonly ExtraNavLink[];
  className?: string;
}

const LINK_BASE_CLASSES =
   "block whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium " + 
  "transition-[color,background-color,box-shadow] duration-200 ease-out " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-base";

const LINK_INACTIVE_CLASSES =
 "text-content-secondary hover:text-accent hover:bg-accent/10";

export function NavigationBar({
  orientation = "horizontal",
  onNavigate,
  extraLinks,
  className,
}: NavigationBarProps) {
  return (
    <nav aria-label="Main" className={className}>
      <ul
        className={cn(
          "flex gap-2 lg:gap-3",
          orientation === "horizontal"
            ? "flex-row flex-nowrap items-center"
            : "flex-col items-stretch",
        )}
      >
        {TOOLS.map((tool: ToolDefinition) => (
          <li key={tool.id}>
            <NavLink
              to={tool.path}
              onClick={onNavigate}
              className={({ isActive }) =>
                cn(
                  LINK_BASE_CLASSES,
                  isActive ? "bg-accent/15 text-accent shadow-[inset_0_0_0_1px_rgba(124,58,237,0.15)]" : LINK_INACTIVE_CLASSES,
                )
              }
              // Marks the current tool for assistive technology in
              // addition to the visual highlight above.
              end
            >
              {tool.name}
            </NavLink>
          </li>
        ))}

        {extraLinks?.map((link) => (
  <li key={link.href}>
  <button
    type="button"
    onClick={() => {
      onNavigate?.();

      window.location.href = link.href;
    }}
    className={cn(
      LINK_BASE_CLASSES,
      LINK_INACTIVE_CLASSES,
      "text-left"
    )}
  >
    {link.label}
  </button>
</li>
))}
      </ul>
    </nav>
  );
}
