import type { SVGProps } from "react";
import type { WhyChooseFeatureId } from "@constants/whyChoose";

/**
 * FeatureIcon — single source of truth for "Why Choose Rahspire?"
 * iconography. Mirrors ToolIcon.tsx / PlatformIcon.tsx: one mapping
 * from id to a small inline glyph, so there's one place to change an
 * icon rather than four scattered inline SVGs.
 */

type IconProps = SVGProps<SVGSVGElement>;

function IconBase({ children, ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      width="22"
      height="22"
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

function AiPoweredIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M8 3.5a2.5 2.5 0 0 0-2.5 2.5v.3A2.8 2.8 0 0 0 4 8.8c0 1 .5 1.9 1.3 2.4v.3A2.5 2.5 0 0 0 8 14h.3" />
      <path d="M12 3.5A2.5 2.5 0 0 1 14.5 6v.3A2.8 2.8 0 0 1 16 8.8c0 1-.5 1.9-1.3 2.4v.3A2.5 2.5 0 0 1 12 14h-.3" />
      <path d="M10 4v10" />
      <path d="M8 6.5h2M10 9h2M8 11.5h2" />
    </IconBase>
  );
}

function BuiltForCreatorsIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="7.5" cy="7" r="2.3" />
      <path d="M3 16c0-2.4 2-4.3 4.5-4.3S12 13.6 12 16" />
      <circle cx="14" cy="7.5" r="1.8" />
      <path d="M13 11.9c1.9.2 3.5 1.7 3.5 3.7" />
    </IconBase>
  );
}

function LightningFastIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path
        d="M11 2.5 4.5 11h4l-.7 6.5L15.5 9h-4l.5-6.5Z"
        fill="currentColor"
        stroke="none"
      />
    </IconBase>
  );
}

function FreeIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="3" y="8" width="14" height="9" rx="1.5" />
      <path d="M3 11.5h14" />
      <path d="M10 8v9" />
      <path d="M10 8c-1.4 0-3-.7-3-2.3S8.2 3.5 9.2 4.2 10 6.5 10 8Z" />
      <path d="M10 8c1.4 0 3-.7 3-2.3S10.8 3.5 9.8 4.2 10 6.5 10 8Z" />
    </IconBase>
  );
}

const ICONS_BY_FEATURE_ID: Record<WhyChooseFeatureId, (props: IconProps) => JSX.Element> =
  {
    "ai-powered": AiPoweredIcon,
    "built-for-creators": BuiltForCreatorsIcon,
    "lightning-fast": LightningFastIcon,
    free: FreeIcon,
  };

export interface FeatureIconProps extends IconProps {
  featureId: WhyChooseFeatureId;
}

export function FeatureIcon({ featureId, ...rest }: FeatureIconProps) {
  const IconComponent = ICONS_BY_FEATURE_ID[featureId];
  return <IconComponent {...rest} />;
}
