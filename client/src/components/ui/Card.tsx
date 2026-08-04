import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@utils/cn";

/**
 * Card — shared Primitive Component.
 *
 * Used across all five tools to present generated output options with
 * equal visual weight (Design System, Section 11 — Card Design
 * Principles). Structural shell only at this stage.
 */

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function Card({ className, children, ...rest }: CardProps) {
  return (
    <div
      className={cn("rounded-md border border-border bg-surface p-4", className)}
      {...rest}
    >
      {children}
    </div>
  );
}
