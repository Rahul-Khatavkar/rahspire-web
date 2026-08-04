import type { ReactNode } from "react";
import { cn } from "@utils/cn";

interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  className?: string;
  children: ReactNode;
}

export function FormField({
  id,
  label,
  required = false,
  hint,
  error,
  className,
  children,
}: FormFieldProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-content-primary"
      >
        {label}
        {required && (
          <span className="ml-1 text-state-error" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {children}

      {hint && !error && (
        <p className="text-xs text-content-secondary">{hint}</p>
      )}

      {error && (
        <p
          id={`${id}-error`}
          className="text-xs text-state-error"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}