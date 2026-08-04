import type { ComponentProps } from "react";
import { Input } from "@components/ui/Input";
import { FormField } from "./FormField";

interface TextAreaFieldProps extends ComponentProps<typeof Input> {
  label: string;
  hint?: string;
  error?: string;
}

export function TextAreaField({
  id,
  label,
  required,
  hint,
  error,
  ...props
}: TextAreaFieldProps) {
  return (
    <FormField
      id={id!}
      label={label}
      required={required}
      hint={hint}
      error={error}
    >
      <Input
        id={id}
        aria-invalid={!!error}
        aria-describedby={
          error ? `${id}-error` : hint ? `${id}-hint` : undefined
        }
        className="min-h-[120px] resize-y aria-[invalid=true]:border-state-error"
        {...props}
      />
    </FormField>
  );
}