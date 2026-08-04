import { WHY_CHOOSE_FEATURES } from "@constants/whyChoose";
import { FeatureCard } from "@components/home/FeatureCard";
import { cn } from "@utils/cn";

/**
 * WhyChooseSection — "Why Choose Rahspire?"
 *
 * Reads entirely from the WHY_CHOOSE_FEATURES constant and renders one
 * FeatureCard per entry, so adding or editing a feature later means
 * editing constants/whyChoose.ts only — no JSX duplicated per card.
 */

export function WhyChooseSection() {
  return (
    <section
      aria-labelledby="why-choose-heading"
      className="relative mx-auto w-full px-4 sm:px-6 lg:w-[88%] lg:max-w-[1400px] lg:px-8"
    >
      {/* Very subtle radial glow behind the section — same accent
          color already used elsewhere, not a new color. */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 -z-10 h-full",
          "bg-[radial-gradient(ellipse_60%_50%_at_50%_20%,rgba(139,92,246,0.10),transparent_70%)]",
        )}
      />

      <div className="flex flex-col items-center gap-2 text-center">
        <h2
          id="why-choose-heading"
          className="text-3xl font-bold text-content-primary sm:text-4xl"
        >
          Why Choose <span className="text-accent">Rahspire</span>?
        </h2>
        <p className="max-w-xl text-balance text-content-secondary">
          Everything you need to create high-quality content faster with AI.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {WHY_CHOOSE_FEATURES.map((feature) => (
          <FeatureCard
            key={feature.id}
            featureId={feature.id}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </div>
    </section>
  );
}
