/**
 * Shared types for the generator UI pattern (Phase 5).
 *
 * These describe the FRONT-END generation lifecycle only — the same
 * shape every future generator page will reuse via `useGeneratorForm`.
 * They intentionally mirror (but are distinct from) the AI Service
 * Layer's `GenerationResult` contract in `src/services/ai/types.ts`:
 * once a real generation call replaces the mock in this phase, this is
 * the boundary that will translate one into the other.
 */

export type GenerationStatus = "idle" | "loading" | "success" | "error";

/** A generic form-error map: one optional message per field name. */
export type FieldErrors<TValues extends Record<string, string>> = Partial<
  Record<keyof TValues, string>
>;
