/**
 * LoadingIndicator — shared Feedback & Status component.
 *
 * Per the architecture's Loading Strategy (Section 11), every tool must
 * show the identical loading presentation the instant a request is
 * submitted. This placeholder establishes the single component all
 * five tools will share; final motion/visual treatment is a design
 * implementation task, not a bootstrap task.
 */

export interface LoadingIndicatorProps {
  label?: string;
}

export function LoadingIndicator({ label = "Generating\u2026" }: LoadingIndicatorProps) {
  return (
    <div role="status" className="flex items-center gap-2 text-content-secondary">
      <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-accent" />
      <span className="text-sm">{label}</span>
    </div>
  );
}
