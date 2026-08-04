/**
 * GeminiBadge — small, non-interactive trust indicator shown in the
 * navbar: "✨ Powered by Google Gemini AI".
 *
 * Deliberately a plain <span>, not a button or link — it communicates
 * a fact about the product, it doesn't do anything. No tabIndex, no
 * role="button", no onClick.
 */

export function GeminiBadge() {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent">
      <span aria-hidden="true">✨</span>
      Powered by AI
    </span>
  );
}
