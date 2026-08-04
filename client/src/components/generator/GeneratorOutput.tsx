import { useState } from "react";
import { Card } from "@components/ui/Card";
import { Button } from "@components/ui/Button";
import { LoadingIndicator } from "@components/ui/LoadingIndicator";
import { EmptyState } from "@components/ui/EmptyState";
import { ErrorState } from "@components/ui/ErrorState";
import type { GenerationStatus } from "@app-types/generator";

/**
 * GeneratorOutput — the shared output section for every generator page.
 *
 * Renders exactly one of four states (Design System, Sections 14–16 —
 * Loading & Feedback States, Empty States, Error States):
 *   - idle    → EmptyState, modeling what a result will look like
 *   - loading → LoadingIndicator
 *   - error   → ErrorState with a retry action
 *   - success → one Card per output option, each with its own copy
 *               button and character count, plus a single Clear action
 *
 * Per Section 11 (Card Design Principles), every output option gets
 * equal visual weight — same card treatment, same actions — so the
 * user compares them on content, not on presentation.
 */

export interface GeneratorOutputProps {
  status: GenerationStatus;
  outputs: string[];
  errorMessage: string | null;
  onRetry: () => void;
  onClear: () => void;
  emptyTitle?: string;
  emptyDescription?: string;
  loadingLabel?: string;
}

export function GeneratorOutput({
  status,
  outputs,
  errorMessage,
  onRetry,
  onClear,
  emptyTitle = "Your results will appear here",
  emptyDescription = "Fill in the form and select Generate to see your options.",
  loadingLabel = "⏳ Generating...\u2026",
}: GeneratorOutputProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  async function handleCopy(text: string, index: number) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      window.setTimeout(
        () => setCopiedIndex((current) => (current === index ? null : current)),
        2000,
      );
    } catch {
      // Clipboard access can fail (permissions, insecure context, etc.);
      // the UI simply doesn't show a confirmation rather than throwing.
    }
  }

  return (
    <section aria-labelledby="generator-output-heading" className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-4">
        <h2
          id="generator-output-heading"
          className="text-lg font-medium text-content-primary"
        >
          Results
        </h2>
        {status === "success" && outputs.length > 0 ? (
          <Button variant="tertiary" onClick={onClear} className="px-2 py-1 text-xs">
            Clear
          </Button>
        ) : null}
      </div>

      {status === "idle" ? (
        <EmptyState title={emptyTitle} description={emptyDescription} />
      ) : null}

      {status === "loading" ? (
        <Card>
          <LoadingIndicator label={loadingLabel} />
        </Card>
      ) : null}

      {status === "error" ? (
        <ErrorState
          message={errorMessage ?? "Something went wrong. Please try again."}
          onRetry={onRetry}
        />
      ) : null}

      {status === "success" ? (
        <ul className="flex flex-col gap-3">
          {outputs.map((output, index) => (
            <li key={index}>
              <Card className="flex flex-col gap-3">
                <p className="whitespace-pre-wrap text-sm leading-relaxed text-content-primary">
                  {output}
                </p>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs text-content-secondary">
                    {output.length} characters
                  </span>
                  <Button
                    variant="secondary"
                    onClick={() => handleCopy(output, index)}
                    className="px-3 py-1.5 text-xs"
                    aria-live="polite"
                  >
                    {copiedIndex === index ? "✓ Copied" : "Copy"}
                  </Button>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
