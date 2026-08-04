import type { GenerationRequest, GenerationResult } from "@services/ai/types";

/**
 * AI Service Layer — single entry point for all generation requests.
 *
 * Per Section 8 of the Technical Architecture Specification, this is the
 * ONLY boundary through which any tool requests generated content. No
 * component, page, or hook should reach past this function to whatever
 * generation capability eventually powers it.
 *
 * This is a bootstrap-stage placeholder: it defines the contract and
 * intentionally does not implement generation. Wiring an actual
 * generation capability behind this function is a future, separate
 * piece of work.
 */
export async function generateContent(
  _request: GenerationRequest,
): Promise<GenerationResult> {
  throw new Error(
    "generateContent() is not yet implemented. The AI Service Layer contract " +
      "is defined, but no generation capability has been wired up during " +
      "project bootstrap.",
  );
}
