/**
 * Shared type definitions for the Tool Module pattern.
 *
 * Per the Technical Architecture Specification (Section 4 — Major
 * Application Modules, Section 6 — Component Architecture), all five
 * tools are configurations of one shared pattern. `ToolId` and
 * `ToolDefinition` describe the shape of that configuration.
 *
 * These types intentionally describe METADATA only (identity, labels,
 * routing) at this bootstrap stage. Input schema, generation
 * instructions, and output formatting rules will extend this shape
 * once each tool's real configuration is implemented — that work is
 * out of scope for project bootstrap.
 */

export type ToolId =
  | "caption-generator"
  | "hook-generator"
  | "youtube-title-generator"
  | "thumbnail-title-generator"
  | "youtube-description-generator";

export interface ToolDefinition {
  /** Stable, unique identifier used across state, services, and analytics. */
  id: ToolId;
  /** Short display name shown in navigation and page titles. */
  name: string;
  /** One-line description of what the tool produces. */
  description: string;
  /** The route this tool is mounted at. */
  path: string;
}
