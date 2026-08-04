import { NavLink } from "react-router-dom";
import { TOOLS } from "@constants";
import { cn } from "@utils/cn";
import type { ToolDefinition } from "@app-types/tool";

/**
 * ToolSwitcher — compact, persistent way to move between the five tools
 * without returning to the homepage first.
 *
 * Per the Design System (Section 12 — Navigation Guidelines), switching
 * tools must feel instant and should not require deep or nested
 * navigation. Reads entirely from the TOOLS registry so a sixth tool
 * added in a future version appears here automatically.
 */

export function ToolSwitcher() {
  return (
    <nav aria-label="Tools" className="mx-auto max-w-3xl px-4 py-3">
      <ul className="flex flex-wrap gap-2">
        {TOOLS.map((tool: ToolDefinition) => (
          <li key={tool.id}>
            <NavLink
              to={tool.path}
              className={({ isActive }) =>
                cn(
                  "rounded-sm px-3 py-1.5 text-sm",
                  isActive
                    ? "bg-accent text-content-primary"
                    : "text-content-secondary hover:text-content-primary",
                )
              }
            >
              {tool.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
