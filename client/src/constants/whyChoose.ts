/**
 * Feature data for the homepage's "Why Choose Rahspire?" section.
 * Data only — the icon glyph for each id lives in FeatureIcon.tsx,
 * mirroring the same split already used for tools and platforms
 * (constants/tools.ts + ToolIcon.tsx, constants/platforms.ts +
 * PlatformIcon.tsx).
 */

export type WhyChooseFeatureId =
  "ai-powered" | "built-for-creators" | "lightning-fast" | "free";

export interface WhyChooseFeature {
  id: WhyChooseFeatureId;
  title: string;
  description: string;
}

export const WHY_CHOOSE_FEATURES: readonly WhyChooseFeature[] = [
  {
    id: "ai-powered",
    title: "AI Powered",
    description:
      "Powered by Google Gemini AI to generate high-quality content in seconds.",
  },
  {
    id: "built-for-creators",
    title: "Built for Creators",
    description: "Designed for creators, YouTubers, marketers and small businesses.",
  },
  {
    id: "lightning-fast",
    title: "Lightning Fast",
    description: "Generate captions, titles, hooks and descriptions instantly.",
  },
  {
    id: "free",
    title: "100% Free",
    description: "No login. No signup. Start creating immediately.",
  },
];
