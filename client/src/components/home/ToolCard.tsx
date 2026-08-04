import { Link } from "react-router-dom";
import { Card } from "@components/ui/Card";
import { ToolIcon } from "@components/home/ToolIcon";
import { cn } from "@utils/cn";
import type { ToolDefinition } from "@app-types/tool";

/**
 * ToolCard — premium feature-card presentation for one tool.
 *
 * Phase 4.3. This is the ONE place tool-card markup and styling is
 * defined; the homepage grid maps over TOOLS and renders this component
 * once per tool rather than inlining card markup per item, so there is
 * no duplicated styling logic to keep in sync.
 *
 * Composes the existing Card primitive (Card owns the neutral surface:
 * background, border, radius, padding) rather than reimplementing a
 * bordered container. Everything specific to "this is a clickable tool
 * feature card" — the icon, hover lift, focus ring, equal-height
 * behavior — lives here, not in Card, since Card is a generic primitive
 * used for any boxed content, not only tool cards.
 *
 * Accessibility: the whole card is a single <Link>, so its entire area
 * is one click/tap target and one Tab stop — not a heading-plus-button
 * pair that would create two stops for one destination. Hover and
 * keyboard-focus states are visually equivalent (`group-focus-visible`
 * mirrors `group-hover`), so keyboard users get the same affordance
 * mouse users do.
 *
 * Phase 4.4 (polish only, no redesign): each card plays the same
 * subtle fade + slide-up entrance used by the Hero
 * (`motion-safe:animate-fade-slide-up`, shared via tailwind.config.ts),
 * staggered per card via the optional `index` prop so the grid arrives
 * in a gentle left-to-right, top-to-bottom sequence rather than all at
 * once. The animation only ever touches `opacity`/`transform`, so it
 * never affects layout or causes a shift. Hover/focus transitions were
 * already tuned to 200ms in Phase 4.3 and are unchanged here.
 */

export interface ToolCardProps {
  tool: ToolDefinition;
  /** Position within the grid, used only to stagger the entrance animation. */
  index?: number;
  className?: string;
}

export function ToolCard({ tool, index = 0, className }: ToolCardProps) {
  // Small, capped stagger so a longer tool list never produces a long
  // wait for the last card — purely cosmetic, has no effect on layout.
  const animationDelayMs = Math.min(index * 60, 240);

  return (
    <Link
      to={tool.path}
      style={{ animationDelay: `${animationDelayMs}ms` }}
      className={cn(
        "group block h-full rounded-md",
        "transition-transform duration-200 ease-out",
        "hover:-translate-y-1",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-base",
        "active:translate-y-0",
        "motion-safe:animate-fade-slide-up",
        className,
      )}
    >
      <Card
        className={cn(
          "flex h-full flex-col gap-3 rounded-xl p-5",
          "transition-[border-color,box-shadow] duration-200 ease-out",
          "group-hover:border-accent/60 group-hover:shadow-lg group-hover:shadow-accent/10",
          "group-focus-visible:border-accent/60",
        )}
      >
        <span
  aria-hidden="true"
  className={cn(
    "inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl",
    "bg-accent/10 text-accent",
    "shadow-[0_0_14px_rgba(139,92,246,0.14)]",
    "transition-all duration-200 ease-out",
    "group-hover:bg-accent/18",
    "group-hover:text-white",
    "group-hover:shadow-[0_0_20px_rgba(139,92,246,0.28)]",
  )}
>
          <ToolIcon
  toolId={tool.id}
  className="transition-colors duration-200"
/>
        </span>

        <div className="flex flex-1 flex-col gap-1.5">
          <h3 className="text-lg font-semibold leading-snug text-content-primary">{tool.name}</h3>
          <p className="text-sm leading-relaxed text-content-secondary">
            {tool.description}
          </p>
        </div>

        <span
          aria-hidden="true"
          className={cn(
            "mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-accent",
            "opacity-0 transition-opacity duration-200 ease-out",
            "group-hover:opacity-100 group-focus-visible:opacity-100",
          )}
        >
          Open tool
          <svg
            viewBox="0 0 16 16"
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 8h8M9 4.5 12.5 8 9 11.5" />
          </svg>
        </span>
      </Card>
    </Link>
  );
}
