/**
 * HeroBadge — small pill above the Hero headline.
 *
 * Purely presentational, matching the approved homepage mockup: a
 * rounded pill with a subtle border and a soft purple glow. Kept as
 * its own component since it's a self-contained, reusable "trust pill"
 * pattern distinct from the headline/subtitle/buttons it sits above.
 */

export function HeroBadge() {
  return (
    <span
      className={
        "inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-accent/30 " +
        "bg-accent/10 px-4 py-1.5 text-xs font-medium text-content-secondary" +
        "shadow-[0_0_20px_-4px] shadow-accent/40 sm:text-sm"
      }
    >
      <span aria-hidden="true" className="text-accent">
        ✦
      </span>
      100% Free • No Login Required • Powered by Google Gemini AI
    </span>
  );
}
