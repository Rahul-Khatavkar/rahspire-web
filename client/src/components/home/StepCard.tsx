import { StepIcon } from "@components/home/StepIcon";
import type { StepId } from "@constants/howItWorks";
import { cn } from "@utils/cn";

/**
 * StepCard — one reusable card for the "How It Works" section: a
 * circular icon container (the anchor the connector lines in
 * HowItWorksSection line up with — see that file for why it must stay
 * exactly 64px/`h-16`), a small numbered badge overlapping its
 * top-right corner, a title, and a description below. Hover lifts the
 * card slightly, brightens the icon circle's border toward accent, and
 * brightens the icon itself — all as one 250ms transition.
 */

export interface StepCardProps {
  stepId: StepId;
  stepNumber: number;
  title: string;
  description: string;
}

export function StepCard({ stepId, stepNumber, title, description }: StepCardProps) {
  return (
    <div
      className={cn(
        "group flex flex-col items-center gap-4 rounded-lg p-4 text-center",
        "transition-transform duration-[250ms] ease-out hover:-translate-y-1.5",
      )}
    >
      <div className="relative">
        <span
          className={cn(
            "flex h-[72px] w-[72px] items-center justify-center rounded-full",
            "border border-border bg-surface text-content-secondary",
            "shadow-md shadow-black/20",
            "transition-colors duration-[250ms] ease-out",
            "group-hover:border-accent/60 group-hover:text-accent",
          )}
        >
          <StepIcon stepId={stepId} />
        </span>

        <span
          className={cn(
            "absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full",
            "border-4 border-base bg-accent text-sm font-semibold text-content-primary",
          )}
        >
          {stepNumber}
        </span>
      </div>

      <div className="flex flex-col gap-1.5">
        <h3 className="font-medium text-content-primary">{title}</h3>
        <p className="max-w-[16rem] text-sm leading-relaxed text-content-secondary">
          {description}
        </p>
      </div>
    </div>
  );
}
