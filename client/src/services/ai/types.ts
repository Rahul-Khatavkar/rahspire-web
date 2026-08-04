import type { ToolId } from "@app-types/tool";

/**
 * AI Service Layer contract.
 *
 * Per the Technical Architecture Specification (Section 8 — AI Service
 * Layer Strategy), every tool requests generated content through one
 * consistent contract: a request always includes the tool identifier,
 * the user's input, and any selected options; a result is always either
 * a set of output options or a clear error.
 *
 * This file defines that contract's shape only. No generation logic is
 * implemented here — that is explicitly out of scope for project
 * bootstrap.
 */

export interface GenerationRequest {
  toolId: ToolId;
  input: string;
  /** Optional tool-specific options, e.g. a selected tone. */
  options?: Record<string, string>;
}

export interface GenerationResultSuccess {
  status: "success";
  outputs: string[];
}

export interface GenerationResultError {
  status: "error";
  message: string;
}

export type GenerationResult = GenerationResultSuccess | GenerationResultError;
