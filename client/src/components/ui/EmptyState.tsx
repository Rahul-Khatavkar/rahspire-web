import type { ReactNode } from "react";

/**
 * EmptyState — shared component for a tool's pre-input state.
 *
 * Per the Design System (Section 15 — Empty States), every tool should
 * model a good example input rather than show a blank field with only
 * a generic label. This placeholder defines the shared shape; each
 * tool supplies its own example content via props once implemented.
 */

export interface EmptyStateProps {
  title: string;
  description?: string;
  children?: ReactNode;
}

export function EmptyState({ title, description, children }: EmptyStateProps) {
  return (
    <div className="rounded-md border border-dashed border-border p-6 text-center">
      <p className="font-medium text-content-primary">{title}</p>
      {description ? (
        <p className="mt-1 text-sm text-content-secondary">{description}</p>
      ) : null}
      {children}
    </div>
  );
}
