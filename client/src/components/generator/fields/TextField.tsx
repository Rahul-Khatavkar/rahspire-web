import { memo } from "react";
import { TextInput } from "@components/ui/TextInput";
import { FormField } from "@components/generator/fields/FormField";

/**
 * TextField — a labeled, single-line text field.
 *
 * Composes the shared FormField (label/hint/error chrome) with the
 * TextInput primitive (the actual control). Used for short free-text
 * generator inputs: audience, keywords, CTA.
 *
 * Wrapped in React.memo: a generator form's fields all share one
 * `values` object, so every keystroke re-renders the whole form.
 * Memoizing each field means a field only re-renders when its own
 * props change — which matters here since the page passes a stable,
 * per-field `onChange` (see CaptionGeneratorPage's `useCallback`s)
 * rather than a fresh inline function every render.
 */

export interface TextFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  error?: string;
  hint?: string;
  maxLength?: number;
}

function TextFieldComponent({
  id,
  label,
  value,
  onChange,
  placeholder,
  required,
  error,
  hint,
  maxLength,
}: TextFieldProps) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <FormField id={id} label={label} required={required} error={error} hint={hint}>
      <TextInput
        id={id}
        name={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        required={required}
        maxLength={maxLength}
        invalid={!!error}
        aria-invalid={!!error}
        aria-describedby={describedBy}
      />
    </FormField>
  );
}

export const TextField = memo(TextFieldComponent);
