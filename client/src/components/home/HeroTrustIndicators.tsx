/**
 * HeroTrustIndicators — the row of four checkmark trust items below the
 * Hero's call-to-action buttons ("100% Free", "No Login", "AI Powered",
 * "Results in Seconds"). Kept as its own component since it's a
 * distinct, self-contained repeated pattern.
 */

const TRUST_ITEMS = ["100% Free", "No Login", "AI Powered", "Results in Seconds"];

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0 text-accent"
    >
      <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
    </svg>
  );
}

export function HeroTrustIndicators() {
  return (
    <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-content-secondary sm:justify-start sm:text-sm">
      {TRUST_ITEMS.map((item) => (
        <li key={item} className="flex items-center gap-1.5 whitespace-nowrap">
          <CheckIcon />
          {item}
        </li>
      ))}
    </ul>
  );
}
