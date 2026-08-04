import type { PlatformId } from "@constants/platforms";

/**
 * PlatformIcon — single source of truth for platform iconography.
 *
 * Renders a small circular, brand-colored badge with a simplified
 * white glyph for the given platform id. Built as plain inline SVG
 * rather than an icon library: no new dependency was introduced for
 * this section, so each mark here is a simplified, generic
 * approximation of the platform's identity (shape + brand color) drawn
 * by hand — not a pixel-accurate reproduction of the official logo
 * artwork.
 *
 * Mirrors the ToolIcon.tsx pattern: one mapping, one place to change a
 * glyph or color.
 */

interface BadgeConfig {
  background: string;
  glowColor: string;
  glyph: JSX.Element;
}

function PlayGlyph() {
  return <path d="M6.5 5.5v9l7-4.5-7-4.5Z" fill="white" />;
}

function CameraGlyph() {
  return (
    <>
      <rect x="5" y="5" width="10" height="10" rx="3" stroke="white" strokeWidth="1.4" />
      <circle cx="10" cy="10" r="2.4" stroke="white" strokeWidth="1.4" />
      <circle cx="12.6" cy="7.4" r="0.6" fill="white" />
    </>
  );
}

function TikTokGlyph() {
  return (
    <path
      d="M11.8 4.5c.3 1.2 1.1 2.1 2.4 2.4v1.9a4.3 4.3 0 0 1-2.4-.8v4.1a3.6 3.6 0 1 1-3.6-3.6c.15 0 .3 0 .45.02v1.95a1.7 1.7 0 1 0 1.35 1.66V4.5h1.76Z"
      fill="white"
    />
  );
}

function LinkedInGlyph() {
  return (
    <path
      d="M6.2 8.2h1.9V15H6.2V8.2Zm.95-3a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2ZM9.6 8.2h1.82v.93h.03c.25-.47.87-.97 1.8-.97 1.93 0 2.28 1.27 2.28 2.92V15h-1.9v-3.5c0-.83-.02-1.9-1.16-1.9-1.16 0-1.34.9-1.34 1.84V15H9.6V8.2Z"
      fill="white"
    />
  );
}

function XGlyph() {
  return (
    <path
      d="M6 6l3.6 4.3L6 14.6h1.4l2.9-3.5 2.5 3.5H15l-3.9-4.6L15 6h-1.4l-2.6 3.2L8.8 6H6Z"
      fill="white"
    />
  );
}

function FacebookGlyph() {
  return (
    <path
      d="M11.3 15V10.4h1.55l.23-1.8h-1.78V7.5c0-.52.14-.87.9-.87h.96V5.02A12.9 12.9 0 0 0 11.8 5c-1.38 0-2.33.84-2.33 2.4v1.2H8V10.4h1.47V15h1.83Z"
      fill="white"
    />
  );
}

function PinterestGlyph() {
  return (
    <path
      d="M10 4.6a5.4 5.4 0 0 0-1.95 10.43c-.03-.44-.05-1.13.01-1.62.06-.44.4-1.9.4-1.9s-.1-.2-.1-.5c0-.48.28-.83.62-.83.3 0 .44.22.44.49 0 .3-.19.74-.29 1.15-.08.35.17.63.51.63.61 0 1.03-.79 1.03-1.72 0-.71-.48-1.24-1.35-1.24-.98 0-1.6.74-1.6 1.56 0 .28.08.48.22.63a.18.18 0 0 1 .04.17c-.02.08-.06.24-.08.31-.03.11-.1.15-.24.09-.64-.26-.94-.96-.94-1.75 0-1.3 1.1-2.86 3.27-2.86 1.75 0 2.9 1.26 2.9 2.62 0 1.79-1 3.13-2.47 3.13-.49 0-.96-.27-1.12-.57l-.31 1.2c-.1.4-.32.9-.49 1.21A5.4 5.4 0 1 0 10 4.6Z"
      fill="white"
    />
  );
}

function DiscordGlyph() {
  return (
    <path
      d="M13.5 6.3a8.6 8.6 0 0 0-2.1-.65l-.13.24c.7.17 1.35.42 1.95.76a7 7 0 0 0-6.44 0 6.3 6.3 0 0 1 1.95-.76l-.13-.24a8.6 8.6 0 0 0-2.1.65C4.9 8 4.4 9.65 4.55 11.28a8.7 8.7 0 0 0 2.6 1.3l.33-.53c-.32-.12-.62-.27-.9-.44l.15-.11c1.72.79 3.65.79 5.35 0l.15.11c-.28.17-.58.32-.9.44l.33.53a8.7 8.7 0 0 0 2.6-1.3C15.6 9.65 15.1 8 13.5 6.3ZM8.2 10.5c-.5 0-.9-.46-.9-1.02 0-.56.4-1.02.9-1.02s.9.46.9 1.02c0 .56-.4 1.02-.9 1.02Zm3.6 0c-.5 0-.9-.46-.9-1.02 0-.56.4-1.02.9-1.02s.9.46.9 1.02c0 .56-.4 1.02-.9 1.02Z"
      fill="white"
    />
  );
}

const BADGES: Record<PlatformId, BadgeConfig> = {
  youtube: { background: "#FF0000", glowColor: "#FF0000", glyph: <PlayGlyph /> },
  instagram: {
    background:
      "linear-gradient(135deg, #FEDA75 0%, #FA7E1E 25%, #D62976 50%, #962FBF 75%, #4F5BD5 100%)",
    glowColor: "#D62976",
    glyph: <CameraGlyph />,
  },
  tiktok: { background: "#000000", glowColor: "#25F4EE", glyph: <TikTokGlyph /> },
  linkedin: { background: "#0A66C2", glowColor: "#0A66C2", glyph: <LinkedInGlyph /> },
  x: { background: "#000000", glowColor: "#8B98A5", glyph: <XGlyph /> },
  facebook: { background: "#1877F2", glowColor: "#1877F2", glyph: <FacebookGlyph /> },
  pinterest: { background: "#E60023", glowColor: "#E60023", glyph: <PinterestGlyph /> },
  discord: { background: "#5865F2", glowColor: "#5865F2", glyph: <DiscordGlyph /> },
};

export interface PlatformIconProps {
  platformId: PlatformId;
  size?: number;
}

export function PlatformIcon({ platformId, size = 44 }: PlatformIconProps) {
  const badge = BADGES[platformId];

  return (
    <span
      aria-hidden="true"
      className="inline-flex shrink-0 items-center justify-center rounded-full transition-transform duration-200 ease-out"
      style={{
        width: size,
        height: size,
        background: badge.background,
        boxShadow: `0 0 18px 2px ${badge.glowColor}55`,
      }}
    >
      <svg viewBox="0 0 20 20" width={size * 0.5} height={size * 0.5} aria-hidden="true">
        {badge.glyph}
      </svg>
    </span>
  );
}
