import { ROUTES } from "@constants/routes";
import type { ToolDefinition } from "@app-types/tool";

/**
 * The Tools Registry.
 *
 * This is the single source of truth for the five Version 1 tools
 * defined in the PRD. Per the architecture's "one pattern, five
 * configurations" principle, every tool-aware piece of the app
 * (navigation, homepage listing, routing) should read from this
 * registry rather than hard-coding tool names or paths.
 *
 * Adding a sixth tool in a future version means adding one entry here
 * (plus its page and generation configuration) — not modifying the
 * shared navigation, layout, or routing logic.
 */

export const TOOLS: readonly ToolDefinition[] = [
  {
    id: "caption-generator",
    name: "AI Caption Generator",
    description: "Generate ready-to-publish social captions in seconds.",
    path: ROUTES.captionGenerator,
  },
  {
    id: "hook-generator",
    name: "Hook Generator",
    description: "Generate attention-grabbing opening lines for your content.",
    path: ROUTES.hookGenerator,
  },
  {
    id: "youtube-title-generator",
    name: "YouTube Title Generator",
    description: "Generate compelling, click-worthy video titles.",
    path: ROUTES.youtubeTitleGenerator,
  },
  {
    id: "thumbnail-title-generator",
    name: "Thumbnail Title Generator",
    description: "Generate short, high-impact text for video thumbnails.",
    path: ROUTES.thumbnailTitleGenerator,
  },
  {
    id: "youtube-description-generator",
    name: "YouTube Description Generator",
    description: "Generate structured, publish-ready video descriptions.",
    path: ROUTES.youtubeDescriptionGenerator,
  },
] as const;

export function getToolById(id: string): ToolDefinition | undefined {
  return TOOLS.find((tool) => tool.id === id);
}
