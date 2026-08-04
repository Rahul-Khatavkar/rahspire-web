/**
 * Shared visual chrome for every form-control primitive (Input,
 * TextInput, Select). Kept in one file so a change to focus rings,
 * borders, or invalid-state styling applies identically everywhere,
 * rather than drifting between three near-identical class strings.
 *
 * Per the Design System (Section 10 — Form & Input Guidelines): focus
 * states must be clearly visible on dark backgrounds, and invalid input
 * should never rely on color alone (each control that uses
 * FIELD_INVALID_CLASSES is always paired with a visible error message
 * via FormField, not just a red border).
 */

export const FIELD_BASE_CLASSES =
  "w-full rounded-md border border-border bg-surface p-3 text-sm text-content-primary " +
  "placeholder:text-content-secondary " +
  "transition-colors duration-200 ease-out " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-base " +
  "disabled:cursor-not-allowed disabled:opacity-50";

export const FIELD_INVALID_CLASSES = "border-state-error";
