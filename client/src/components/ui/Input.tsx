import type { TextareaHTMLAttributes } from "react";
import { cn } from "@utils/cn";
import { FIELD_BASE_CLASSES, FIELD_INVALID_CLASSES } from "@components/ui/fieldStyles";

/**
 * Input — shared Primitive Component.
 *
 * Every tool's single input field (Design System, Section 10 — Form &
 * Input Guidelines) should compose this component rather than a
 * per-tool textarea, so focus states, sizing, and behavior stay
 * identical across all five tools.
 *
 * Phase 5: styling now comes from the shared `fieldStyles` constants so
 * `Input`, `TextInput`, and `Select` never drift out of sync. Accepts
 * an `invalid` flag (in addition to the native `aria-invalid`) purely
 * for the visual border — the actual accessible error association is
 * still the caller's responsibility via `aria-describedby`.
 */

export interface InputProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
}

export function Input({ className, invalid, ...rest }: InputProps) {
  return (
    <textarea
      className={cn(FIELD_BASE_CLASSES, invalid && FIELD_INVALID_CLASSES, className)}
      {...rest}
    />
  );
}
