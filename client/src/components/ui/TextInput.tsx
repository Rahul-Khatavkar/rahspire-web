import type { InputHTMLAttributes } from "react";
import { cn } from "@utils/cn";
import { FIELD_BASE_CLASSES, FIELD_INVALID_CLASSES } from "@components/ui/fieldStyles";

/**
 * TextInput — shared Primitive Component for single-line text entry.
 *
 * Complements the existing `Input` primitive (a multi-line textarea,
 * used where a fuller description is expected — e.g. a generator's
 * main topic field). `TextInput` is for short, single-line values like
 * an audience description, comma-separated keywords, or a CTA phrase.
 * Same visual language as `Input` via the shared `fieldStyles`
 * constants — no separate styling system.
 */

export interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
}

export function TextInput({
  className,
  invalid,
  type = "text",
  ...rest
}: TextInputProps) {
  return (
    <input
      type={type}
      className={cn(FIELD_BASE_CLASSES, invalid && FIELD_INVALID_CLASSES, className)}
      {...rest}
    />
  );
}
