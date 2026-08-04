import type { ReactNode } from "react";

/**
 * FormField — shared wrapper for label + control + hint/error.
 *
 * Every field in the generator form (TextField, TextAreaField,
 * SelectField) composes this component rather than re-implementing
 * label markup, the required-field indicator, or error-message
 * wiring three separate times. This is the ONE place that decides
 * what a labeled form field looks like.
 *
 * Accessibility:
 *   - `label` is a real <label htmlFor={id}>, not a styled <span>.
 *   - The required asterisk is `aria-hidden`; a visually-hidden
 *     "(required)" is read instead, so screen readers get a word,
 *     not a symbol.
 *   - The error message has `role="alert"` so assistive technology
 *     announces it as soon as it appears (e.g. after a failed
 *     Generate attempt), and its `id` is what callers pass to their
 *     control's `aria-describedby`.
 */

export interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
}

export function FormField({
  id,
  label,
  required,
  error,
  hint,
  children,
}: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-content-primary">
        {label}
        {required ? (
          <>
            <span aria-hidden="true" className="ml-0.5 text-state-error">
              *
            </span>
            <span className="sr-only"> (required)</span>
          </>
        ) : null}
      </label>

      {children}

      {error ? (
        <p id={`${id}-error`} role="alert" className="text-xs text-state-error">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-xs text-content-secondary">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
