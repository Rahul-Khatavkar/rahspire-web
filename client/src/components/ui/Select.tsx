import type { SelectHTMLAttributes } from "react";
import { cn } from "@utils/cn";
import { FIELD_BASE_CLASSES, FIELD_INVALID_CLASSES } from "@components/ui/fieldStyles";

/**
 * Select — shared Primitive Component for choosing one of a fixed set
 * of options (e.g. platform, tone, caption length). Same visual
 * language as `Input`/`TextInput` via the shared `fieldStyles`
 * constants. Renders a plain native <select> — no custom dropdown
 * widget — which keeps keyboard and screen-reader behavior correct for
 * free, with no extra dependency.
 */

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options: readonly SelectOption[];
  invalid?: boolean;
  /** Optional leading, disabled placeholder option (e.g. "Select a platform"). */
  placeholder?: string;
}

export function Select({
  className,
  invalid,
  options,
  placeholder,
  ...rest
}: SelectProps) {
  return (
    <select
      className={cn(
        FIELD_BASE_CLASSES,
        "appearance-none bg-no-repeat",
        invalid && FIELD_INVALID_CLASSES,
        className,
      )}
      {...rest}
    >
      {placeholder ? (
        <option value="" disabled>
          {placeholder}
        </option>
      ) : null}
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
