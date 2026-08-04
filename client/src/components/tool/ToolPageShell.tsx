import { EmptyState } from "@components/ui/EmptyState";
import type { ToolDefinition } from "@app-types/tool";

/**
 * ToolPageShell — the shared Pattern Component every tool page composes.
 *
 * Per the Technical Architecture Specification (Section 4 — Major
 * Application Modules, "Tool Module: shared pattern, five
 * configurations"), each of the five tools is a configuration of ONE
 * underlying page pattern, not five separately built pages.
 *
 * At this bootstrap stage, the shell only renders the tool's identity
 * (name + description) and a placeholder empty state — the real input
 * panel, generation trigger, and output panel described in the
 * architecture will be added to this single shell later, at which
 * point all five tool pages inherit the change simultaneously.
 */

export interface ToolPageShellProps {
  tool: ToolDefinition;
}

export function ToolPageShell({ tool }: ToolPageShellProps) {
  return (
    <section aria-labelledby="tool-page-title" className="flex flex-col gap-6">
      <div>
        <h1 id="tool-page-title" className="text-2xl font-semibold text-content-primary">
          {tool.name}
        </h1>
        <p className="mt-1 text-content-secondary">{tool.description}</p>
      </div>

      {/*
        Placeholder only. The real input panel, generate action, and
        output panel (per Design System Sections 10 & 11) are intentionally
        not implemented during project bootstrap.
      */}
      <EmptyState
        title="This tool is not yet implemented"
        description="The input panel, generation flow, and output cards for this tool will be built on top of this shared shell."
      />
    </section>
  );
}
