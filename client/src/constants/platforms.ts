/**
 * Platform data for the homepage's "Trusted by Creators Everywhere"
 * orbit section. Data only (id + display name) — the icon glyph and
 * brand color for each id live in PlatformIcon.tsx, mirroring the same
 * split already used for tools (constants/tools.ts + ToolIcon.tsx).
 */

export type PlatformId =
  | "youtube"
  | "instagram"
  | "tiktok"
  | "linkedin"
  | "x"
  | "facebook"
  | "pinterest"
  | "discord";

export interface PlatformDefinition {
  id: PlatformId;
  name: string;
}

export const PLATFORMS: readonly PlatformDefinition[] = [
  { id: "youtube", name: "YouTube" },
  { id: "instagram", name: "Instagram" },
  { id: "tiktok", name: "TikTok" },
  { id: "linkedin", name: "LinkedIn" },
  { id: "x", name: "X" },
  { id: "facebook", name: "Facebook" },
  { id: "pinterest", name: "Pinterest" },
  { id: "discord", name: "Discord" },
];
