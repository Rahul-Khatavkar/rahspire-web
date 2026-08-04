import type { InputHTMLAttributes } from "react";
import { cn } from "@utils/cn";
import { FormField } from "./FormField";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  error?: string;
}

export function TextField({
  id,
  label,
  required,
  hint,
  error,
  className,
  ...props
}: TextFieldProps) {
  return (
    <FormField
      id={id!}
      label={label}
      required={required}
      hint={hint}
      error={error}
    >
      <input
        id={id}
        aria-invalid={!!error}
        aria-describedby={
          error ? `${id}-error` : hint ? `${id}-hint` : undefined
        }
        className={cn(
          "w-full rounded-md border border-border bg-surface px-3 py-3",
          "text-content-primary placeholder:text-content-secondary",
          "focus:outline-none focus:ring-2 focus:ring-accent",
          "aria-[invalid=true]:border-state-error",
          className
        )}
        {...props}
      />
    </FormField>
  );
}