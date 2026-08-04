import { STATS } from "@constants/stats";
import { StatCard } from "@components/home/StatCard";
import { cn } from "@utils/cn";

/**
 * StatsSection — the row of four statistics below the tool grid.
 *
 * Per the reference, this is ONE rounded, bordered container with a
 * soft ambient glow behind it — not four individually-cardified
 * stats — so the container/border/glow live here, and StatCard only
 * renders each cell's icon/value/label content.
 */

export function StatsSection() {
  return (
    <section
      aria-label="Rahspire by the numbers"
      className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
    >
      {/* Soft purple ambient glow behind the container. */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 -z-10",
          "bg-[radial-gradient(ellipse_70%_80%_at_50%_50%,rgba(139,92,246,0.14),transparent_70%)]",
          "blur-2xl",
        )}
      />

      <div
        className={cn(
          "rounded-2xl border border-accent/20 bg-surface/80 px-8 py-8 shadow-[0_0_40px_rgba(139,92,246,0.12)] backdrop-blur-md sm:px-12",
        )}
      >
        <div className="grid grid-cols-2 gap-y-8 sm:grid-cols-4 sm:gap-y-0">
          {STATS.map((stat, index) => (
            <StatCard
              key={stat.id}
              statId={stat.id}
              value={stat.value}
              label={stat.label}
              withDivider={index > 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
