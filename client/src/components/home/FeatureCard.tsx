import { FeatureIcon } from "@components/home/FeatureIcon";
import type { WhyChooseFeatureId } from "@constants/whyChoose";
import { cn } from "@utils/cn";

/**
 * FeatureCard — one reusable card for the "Why Choose Rahspire?"
 * section. Solid dark surface (no glassmorphism, no gradients),
 * matching the reference exactly: rounded corners, a soft border, a
 * small icon badge, a title, and a description. Hover lifts the card,
 * brightens the border toward accent, brightens the icon, and
 * deepens the shadow — all as one 250ms transition.
 */

export interface FeatureCardProps {
  featureId: WhyChooseFeatureId;
  title: string;
  description: string;
}

export function FeatureCard({ featureId, title, description }: FeatureCardProps) {
  return (
    <div
      className={cn(
        "group flex h-full flex-col gap-4 rounded-lg border border-border bg-surface px-6 py-5",
        "shadow-md shadow-black/20",
        "transition-[transform,box-shadow,border-color] duration-[250ms] ease-out",
        "hover:-translate-y-1.5 hover:border-accent/60 hover:shadow-xl hover:shadow-accent/10",
      )}
    >
      <span
  className={cn(
    "inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent shadow-[0_0_14px_rgba(139,92,246,0.14)]",
    "transition-all duration-[250ms] ease-out",
    "group-hover:bg-accent/18 group-hover:text-white group-hover:shadow-[0_0_20px_rgba(139,92,246,0.28)]",
  )}
>
        <FeatureIcon featureId={featureId} />
      </span>

      <div className="flex flex-col gap-1.5">
        <h3 className="text-lg font-semibold text-content-primary">{title}</h3>
        <p className="text-sm leading-relaxed text-content-secondary">{description}</p>
      </div>
    </div>
  );
}
