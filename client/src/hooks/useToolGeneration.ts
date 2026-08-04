import { useState } from "react";
import type { ToolId } from "@app-types/tool";

/**
 * useToolGeneration — placeholder for the shared generation-state hook
 * described in the Technical Architecture Specification (Section 7 —
 * State Management Strategy).
 *
 * Every tool will eventually consume one shared hook like this one to
 * track input, generation status, and output — rather than each tool
 * inventing its own state shape. Per project bootstrap scope, this hook
 * only defines that shared shape; it does not call the AI Service Layer
 * or contain any generation/business logic yet.
 */

export type GenerationStatus = "idle" | "in-progress" | "complete" | "error";

export interface ToolGenerationState {
  status: GenerationStatus;
  input: string;
  outputs: string[];
  errorMessage: string | null;
}

const INITIAL_STATE: ToolGenerationState = {
  status: "idle",
  input: "",
  outputs: [],
  errorMessage: null,
};

export function useToolGeneration(_toolId: ToolId) {
  const [state, setState] = useState<ToolGenerationState>(INITIAL_STATE);

  function setInput(input: string) {
    setState((prev) => ({ ...prev, input }));
  }

  function reset() {
    setState(INITIAL_STATE);
  }

  // Intentionally not implemented: wiring this to the AI Service Layer
  // (generateContent) is generation/business logic and is out of scope
  // for project bootstrap.
  return {
    state,
    setInput,
    reset,
  };
}
