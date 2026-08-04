import { HOW_IT_WORKS_STEPS } from "@constants/howItWorks";
import { StepCard } from "@components/home/StepCard";
import { cn } from "@utils/cn";

/**
 * HowItWorksSection — "How It Works."
 *
 * Reads entirely from HOW_IT_WORKS_STEPS and renders one StepCard per
 * entry. The two dashed connector segments are a separate absolutely
 * positioned layer (hidden below `sm`) rather than something each
 * StepCard draws itself, since a connector belongs to the gap BETWEEN
 * two cards, not to either card individually.
 *
 * The connector's `top-12` (48px) is deliberately tied to StepCard's
 * fixed geometry: each card has `p-4` (16px) padding above a `h-16`
 * (64px) icon circle, so the circle's vertical center sits at
 * 16 + 32 = 48px from the top of the grid row — as long as every card
 * stays top-aligned in its grid cell (the CSS Grid default), the line
 * will always cross exactly through the center of each icon circle.
 * The three icon circles sit at the horizontal center of three equal
 * grid columns (1/6, 1/2, 5/6 of the row width), so the two segments
 * span exactly between those points.
 */

export function HowItWorksSection() {
  return (
    <section
  id="docs"
  aria-labelledby="how-it-works-heading"
  className="scroll-mt-28 mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8"
>
      <div className="flex flex-col items-center gap-2 text-center">
        <h2
          id="how-it-works-heading"
          className="text-3xl font-bold text-content-primary sm:text-4xl"
        >
          How It <span className="text-accent">Works</span>
        </h2>
        <p className="max-w-xl text-balance text-content-secondary">
          Create AI-powered content in three simple steps.
        </p>
      </div>

      <div className="relative mt-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[52px] hidden sm:block"
        >
          <div
            className={cn(
              "absolute left-[16.666%] right-[50%] border-t-2 border-dashed border-accent/30",
            )}
          />
          <div
            className={cn(
              "absolute left-[50%] right-[16.666%] border-t-2 border-dashed border-accent/45",
            )}
          />
        </div>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-10 lg:gap-14">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <StepCard
              key={step.id}
              stepId={step.id}
              stepNumber={step.number}
              title={step.title}
              description={step.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
