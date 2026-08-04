import { cn } from "@utils/cn";
import { StatsIcon } from "@components/home/StatsIcon";
import type { StatId } from "@components/home/StatsIcon";

/**
 * StatCard — one statistic cell inside the Stats section's single
 * rounded container.
 */

export interface StatCardProps {
  statId: StatId;
  value: string;
  label: string;
  /** Adds a left divider — used for every column after the first on `sm` and up. */
  withDivider?: boolean;
}

const STAT_COLORS: Record<StatId, string> = {
  "content-generated":
    "text-violet-500 drop-shadow-[0_0_16px_rgba(139,92,246,0.45)]",

  "tools-available":
    "text-amber-300 drop-shadow-[0_0_16px_rgba(252,211,77,0.45)]",

  "login-required":
    "text-emerald-400 drop-shadow-[0_0_16px_rgba(52,211,153,0.45)]",

  "generation-time":
    "text-orange-400 drop-shadow-[0_0_16px_rgba(251,146,60,0.45)]",
};

export function StatCard({
  statId,
  value,
  label,
  withDivider,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "group flex items-center justify-center px-6 py-2",
        withDivider && "sm:border-l sm:border-accent/10",
      )}
    >
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="
            mt-1
            flex h-9 w-9 shrink-0 items-center justify-center
            text-accent
            drop-shadow-[0_0_14px_rgba(139,92,246,0.35)]
            transition-all duration-300
            group-hover:drop-shadow-[0_0_22px_rgba(139,92,246,0.6)]
          "
        >
          <StatsIcon
  statId={statId}
  className={cn(
  "flex h-9 w-9 items-center justify-center transition-all duration-300",
  STAT_COLORS[statId],
  )}
/>
        </span>

        <div className="flex flex-col">
          <span className={cn(
    "text-2xl font-bold sm:text-3xl",
    STAT_COLORS[statId].split(" drop-shadow")[0],
  )}>
            {value}
          </span>

          <span className="mt-1 text-sm leading-snug text-content-secondary">
            {label}
          </span>
        </div>
      </div>
    </div>
  );
}