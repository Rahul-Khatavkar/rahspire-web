import type { ReactNode } from "react";

/**
 * GeneratorLayout — the shared page-level shell for every generator.
 *
 * Per the Design System (Section 6 — Spacing & Layout Principles) and
 * the Technical Architecture Specification (Section 6 — Component
 * Architecture, "Pattern Components"), every tool follows the same
 * vertical flow: header, then input, then output. This component is
 * that shared shape — a generator page passes its header, form, and
 * output as props, and this is the only place that decides how much
 * space sits between them and how wide the column is.
 *
 * Deliberately single-column at every breakpoint (mobile through
 * desktop), consistent with the architecture's "narrow, centered
 * working area" principle rather than a multi-column tool layout.
 */

export interface GeneratorLayoutProps {
  header: ReactNode;
  form: ReactNode;
  output: ReactNode;
}

export function GeneratorLayout({ header, form, output }: GeneratorLayoutProps) {
  return (
  <div className="relative overflow-visible">
    {/* Purple glow */}
    <div className="pointer-events-none absolute -top-40 right-[-120px] h-[520px] w-[520px] rounded-full bg-accent/10 blur-[180px]" />

    {/* Blue glow */}
    <div className="pointer-events-none absolute -bottom-52 -left-40 h-[500px] w-[500px] rounded-full bg-sky-500/5 blur-[220px]" />

  

    <div className="relative z-10 flex flex-col gap-8 sm:gap-10">
      {header}
      {form}
      {output}
    </div>
  </div>
);
}
