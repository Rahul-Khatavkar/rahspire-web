import { useCallback, useMemo, useState } from "react";
import type { FieldErrors, GenerationStatus } from "@app-types/generator";

/**
 * useGeneratorForm — the shared state hook every generator page uses.
 *
 * This is the fulfillment of the placeholder described in the
 * Technical Architecture Specification (Section 7 — State Management
 * Strategy): one hook, reused by every tool, that tracks input,
 * generation status, and output — rather than each tool inventing its
 * own state shape.
 *
 * It is deliberately generic over the shape of a tool's form values
 * (`TValues`), so the Caption Generator, and every generator built
 * after it, configure this hook rather than writing a new one.
 *
 * IMPORTANT — AI Service Layer boundary: `simulateGenerate` is the
 * ONLY place this hook talks to anything resembling generation. Right
 * now every generator page passes in a mock function that resolves
 * after a timeout (Phase 5 scope: no backend, no AI integration). When
 * the real AI Service Layer (`src/services/ai/aiService.ts`) is wired
 * up, only that one function argument changes — this hook's state
 * machine, validation flow, and return shape do not.
 */

export interface UseGeneratorFormOptions<TValues extends Record<string, string>> {
  initialValues: TValues;
  /** Returns an error per invalid field; an empty object means the form is valid. */
  validate: (values: TValues) => FieldErrors<TValues>;
  /** Simulates (for now) a generation request and resolves with output options. */
  simulateGenerate: (values: TValues) => Promise<string[]>;
}

export interface UseGeneratorFormResult<TValues extends Record<string, string>> {
  values: TValues;
  errors: FieldErrors<TValues>;
  status: GenerationStatus;
  outputs: string[];
  errorMessage: string | null;
  isValid: boolean;
  setField: (name: keyof TValues, value: string) => void;
  generate: () => Promise<void>;
  clearOutput: () => void;
  resetForm: () => void;
}

export function useGeneratorForm<TValues extends Record<string, string>>({
  initialValues,
  validate,
  simulateGenerate,
}: UseGeneratorFormOptions<TValues>): UseGeneratorFormResult<TValues> {
  const [values, setValues] = useState<TValues>(initialValues);
  const [errors, setErrors] = useState<FieldErrors<TValues>>({});
  const [status, setStatus] = useState<GenerationStatus>("idle");
  const [outputs, setOutputs] = useState<string[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Recomputed on every value change so the Generate button's disabled
  // state always reflects the current form, without waiting for a
  // submit attempt.
  const isValid = useMemo(
    () => Object.keys(validate(values)).length === 0,
    [values, validate],
  );

  const setField = useCallback((name: keyof TValues, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    // Clear a field's error the moment the user edits it, rather than
    // leaving a stale message up until the next submit attempt.
    setErrors((prev: FieldErrors<TValues>) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }, []);

  const generate = useCallback(async () => {
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus("loading");
    setErrorMessage(null);

    try {
      const result = await simulateGenerate(values);
      setOutputs(result);
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong while generating. Please try again.",
      );
    }
  }, [values, validate, simulateGenerate]);

  const clearOutput = useCallback(() => {
    setOutputs([]);
    setStatus("idle");
    setErrorMessage(null);
  }, []);

  const resetForm = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setOutputs([]);
    setStatus("idle");
    setErrorMessage(null);
  }, [initialValues]);

  return {
    values,
    errors,
    status,
    outputs,
    errorMessage,
    isValid,
    setField,
    generate,
    clearOutput,
    resetForm,
  };
}
