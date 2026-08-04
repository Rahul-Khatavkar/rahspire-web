import type { SVGProps } from "react";
import {
  RocketLaunchIcon,
  SparklesIcon,
  ShieldCheckIcon,
  BoltIcon,
} from "@heroicons/react/24/solid";

export type StatId =
  | "content-generated"
  | "tools-available"
  | "login-required"
  | "generation-time";

type IconProps = SVGProps<SVGSVGElement>;

const ICONS = {
  "content-generated": RocketLaunchIcon,
  "tools-available": SparklesIcon,
  "login-required": ShieldCheckIcon,
  "generation-time": BoltIcon,
} as const;

export interface StatsIconProps extends IconProps {
  statId: StatId;
}

export function StatsIcon({ statId, className, ...rest }: StatsIconProps) {
  const Icon = ICONS[statId];

  return (
    <Icon
      className={className}
      width={34}
      height={34}
      {...rest}
    />
  );
}