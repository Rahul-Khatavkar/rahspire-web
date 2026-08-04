import { memo } from "react";
import { Select, type SelectOption } from "@components/ui/Select";
import { FormField } from "@components/generator/fields/FormField";

/**
 * SelectField — a labeled dropdown field.
 *
 * Composes the shared FormField with the Select primitive. Used for
 * every fixed-choice generator input: platform, tone, caption length.
 *
 * Wrapped in React.memo for the same reason as TextField — see that
 * file's docstring.
 */

export interface SelectFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly SelectOption[];
  placeholder?: string;
  required?: boolean;
  error?: string;
  hint?: string;
}

function SelectFieldComponent({
  id,
  label,
  value,
  onChange,
  options,
  placeholder,
  required,
  error,
  hint,
}: SelectFieldProps) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <FormField id={id} label={label} required={required} error={error} hint={hint}>
      <Select
        id={id}
        name={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        options={options}
        placeholder={placeholder}
        required={required}
        invalid={!!error}
        aria-invalid={!!error}
        aria-describedby={describedBy}
      />
    </FormField>
  );
}

export const SelectField = memo(SelectFieldComponent);
