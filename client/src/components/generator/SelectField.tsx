import type { SelectHTMLAttributes } from "react";
import { cn } from "@utils/cn";
import { FormField } from "./FormField";
import type { SelectOption } from "@components/ui/Select";

interface SelectFieldProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "children"> {
  label: string;
  hint?: string;
  error?: string;
  options: readonly SelectOption[];
}

export function SelectField({
  id,
  label,
 required,
  hint,
  error,
  className,
  options,
  ...props
}: SelectFieldProps) {
  return (
    <FormField
      id={id!}
      label={label}
      required={required}
      hint={hint}
      error={error}
    >
      <select
        id={id}
        aria-invalid={!!error}
        aria-describedby={
          error ? `${id}-error` : hint ? `${id}-hint` : undefined
        }
        className={cn(
          "w-full rounded-md border border-border bg-surface px-3 py-3",
          "text-content-primary",
          "focus:outline-none focus:ring-2 focus:ring-accent",
          "aria-[invalid=true]:border-state-error",
          className
        )}
        {...props}
      >
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            disabled={option.value === ""}
          >
            {option.label}
          </option>
        ))}
      </select>
    </FormField>
  );
}