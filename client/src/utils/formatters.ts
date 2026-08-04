/**
 * Shared formatting helpers.
 *
 * Intentionally minimal at bootstrap stage — populate as real tool
 * output (character counts, truncation for previews, etc.) is
 * implemented. Centralizing these here (rather than per-tool) keeps
 * formatting behavior consistent across all five tools, per the
 * architecture's "shared by default" principle.
 */

/** Truncates text to a maximum length, appending an ellipsis if cut. */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trimEnd()}\u2026`;
}
