import { memo } from "react";
import { Input } from "@components/ui/Input";
import { FormField } from "@components/generator/fields/FormField";

/**
 * TextAreaField — a labeled, multi-line text field.
 *
 * Composes the shared FormField with the existing `Input` primitive
 * (already a textarea — see src/components/ui/Input.tsx). Used for a
 * generator's main free-text field, e.g. Content Topic, where a
 * longer, wrapped description is expected.
 *
 * Wrapped in React.memo for the same reason as TextField — see that
 * file's docstring.
 */

export interface TextAreaFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  error?: string;
  hint?: string;
  rows?: number;
}

function TextAreaFieldComponent({
  id,
  label,
  value,
  onChange,
  placeholder,
  required,
  error,
  hint,
  rows = 3,
}: TextAreaFieldProps) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <FormField id={id} label={label} required={required} error={error} hint={hint}>
      <Input
        id={id}
        name={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        required={required}
        rows={rows}
        invalid={!!error}
        aria-invalid={!!error}
        aria-describedby={describedBy}
      />
    </FormField>
  );
}

export const TextAreaField = memo(TextAreaFieldComponent);
