/**
 * ErrorState — shared Feedback & Status component.
 *
 * Per the architecture's Error Handling Strategy (Section 10), every
 * tool surfaces errors through one shared, plain-language component
 * with a clear recovery action, rather than tool-specific error UI.
 */

export interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div role="alert" className="rounded-md border border-state-error/40 p-4">
      <p className="text-sm text-state-error">{message}</p>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-2 text-sm font-medium text-content-primary underline"
        >
          Try again
        </button>
      ) : null}
    </div>
  );
}
