/**
 * Lightweight className combiner.
 *
 * Shared UI primitives (Section 12 — Reusable Component Philosophy)
 * accept a `className` prop for one-off layout overrides. This utility
 * keeps that composition readable and filters out falsy values so
 * conditional classes can be written inline without extra dependencies.
 *
 * Usage:
 *   cn("base-class", isActive && "active-class", className)
 */
export function cn(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(" ");
}
