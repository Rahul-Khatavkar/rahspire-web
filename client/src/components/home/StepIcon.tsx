import type { SVGProps } from "react";
import type { StepId } from "@constants/howItWorks";

/**
 * StepIcon — single source of truth for "How It Works" iconography.
 * Mirrors ToolIcon.tsx / PlatformIcon.tsx / FeatureIcon.tsx: one
 * mapping from id to a small inline glyph.
 */

type IconProps = SVGProps<SVGSVGElement>;

function IconBase({ children, ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      width="24"
      height="24"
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

function ChooseToolIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="3" y="3" width="6" height="6" rx="1.2" />
      <rect x="11" y="3" width="6" height="6" rx="1.2" />
      <rect x="3" y="11" width="6" height="6" rx="1.2" />
      <rect x="11" y="11" width="6" height="6" rx="1.2" />
    </IconBase>
  );
}

function EnterTopicIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M13.5 3.5a1.7 1.7 0 0 1 2.4 2.4L7 15l-3.5 1L4.5 12.5l9-9Z" />
      <path d="M12 5l3 3" />
    </IconBase>
  );
}

function CopyUseIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="7.5" y="7.5" width="9" height="9" rx="1.5" />
      <path d="M12.5 7.5V5a1.5 1.5 0 0 0-1.5-1.5H5A1.5 1.5 0 0 0 3.5 5v6A1.5 1.5 0 0 0 5 12.5h2.5" />
    </IconBase>
  );
}

const ICONS_BY_STEP_ID: Record<StepId, (props: IconProps) => JSX.Element> = {
  "choose-tool": ChooseToolIcon,
  "enter-topic": EnterTopicIcon,
  "copy-use": CopyUseIcon,
};

export interface StepIconProps extends IconProps {
  stepId: StepId;
}

export function StepIcon({ stepId, ...rest }: StepIconProps) {
  const IconComponent = ICONS_BY_STEP_ID[stepId];
  return <IconComponent {...rest} />;
}
