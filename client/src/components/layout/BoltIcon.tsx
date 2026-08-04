/**
 * BoltIcon — the small lightning-bolt mark shown beside the "Rahspire"
 * wordmark in the navbar and drawer, matching the approved homepage
 * mockup. Purely decorative next to visible text, so it's aria-hidden.
 */

export function BoltIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="currentColor"
      aria-hidden="true"
      className="shrink-0 text-accent"
    >
      <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
    </svg>
  );
}
