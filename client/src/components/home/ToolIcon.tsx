import type { SVGProps } from "react";
import type { ToolId } from "@app-types/tool";

/**
 * ToolIcon — single source of truth for tool iconography.
 *
 * Per the Design System (Section 8 — Iconography Style): one consistent,
 * line-based icon style, uniform stroke weight, used sparingly and only
 * for recognition — never decoration. Each of the five tools gets one
 * simple glyph here; nowhere else in the codebase should define a
 * tool-specific icon, so this file is the only place to touch if an
 * icon changes.
 */

type IconProps = SVGProps<SVGSVGElement>;

function IconBase({ children, ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  );
}

function CaptionIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M3 5.5A2.5 2.5 0 0 1 5.5 3h9A2.5 2.5 0 0 1 17 5.5v5a2.5 2.5 0 0 1-2.5 2.5H8l-3.5 3v-3H5.5A2.5 2.5 0 0 1 3 10.5v-5Z" />
      <line x1="6.5" y1="7" x2="13.5" y2="7" />
      <line x1="6.5" y1="9.5" x2="11" y2="9.5" />
    </IconBase>
  );
}

function HookIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="7" cy="3.4" r="1.1" fill="currentColor" stroke="none" />
      <path d="M7 4.5v6.5a3 3 0 1 0 6 0V9" />
    </IconBase>
  );
}

function PlayFrameIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="3" y="4.5" width="14" height="11" rx="2.5" />
      <path d="M8.3 7.8v4.4l4-2.2-4-2.2Z" fill="currentColor" stroke="none" />
    </IconBase>
  );
}

function ImageFrameIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="3" y="4" width="14" height="12" rx="2" />
      <circle cx="7.3" cy="8" r="1.1" />
      <path d="M4 14.2l3.6-3.6 2.6 2.6 2-2 3.8 3.4" />
    </IconBase>
  );
}

function DocumentIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M6.5 3h5l3 3v10.5a0.5 0.5 0 0 1-0.5 0.5h-7.5a0.5 0.5 0 0 1-0.5-0.5V3.5A0.5 0.5 0 0 1 6.5 3Z" />
      <path d="M11.5 3v3h3" />
      <line x1="7.5" y1="10.5" x2="12.5" y2="10.5" />
      <line x1="7.5" y1="13" x2="12.5" y2="13" />
    </IconBase>
  );
}

const ICONS_BY_TOOL_ID: Record<ToolId, (props: IconProps) => JSX.Element> = {
  "caption-generator": CaptionIcon,
  "hook-generator": HookIcon,
  "youtube-title-generator": PlayFrameIcon,
  "thumbnail-title-generator": ImageFrameIcon,
  "youtube-description-generator": DocumentIcon,
};

export interface ToolIconProps extends IconProps {
  toolId: ToolId;
}

export function ToolIcon({ toolId, ...rest }: ToolIconProps) {
  const IconComponent = ICONS_BY_TOOL_ID[toolId];
  return <IconComponent {...rest} />;
}
