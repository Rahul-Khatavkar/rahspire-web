import { Button } from "@components/ui/Button";
import { HeroBadge } from "@components/home/HeroBadge";
import { HeroTrustIndicators } from "@components/home/HeroTrustIndicators";
import { HeroPreviewCard } from "@components/home/HeroPreviewCard";
import { TOOLS } from "@constants/tools";
import { cn } from "@utils/cn";

/**
 * Hero — premium, top-of-homepage introduction to Rahspire.
 *
 * Rebuilt to match the approved homepage mockup: a two-column layout
 * on desktop (text on the left, a purely visual preview card on the
 * right), stacking to a single column on mobile with the preview card
 * moving below the text. Still a self-contained Presentation Layer
 * component — no application state, no service calls, no new
 * dependency. Composes the existing Button primitive plus three small
 * Hero-only components (HeroBadge, HeroTrustIndicators,
 * HeroPreviewCard) rather than inlining all of that markup here.
 *
 * Background: a soft, wide purple radial gradient sits behind the
 * whole section (a static CSS gradient, not an image or animation),
 * matching the mockup's ambient glow. The Navbar above this section
 * was not touched.
 *
 * Width: RootLayout's `<main>` no longer applies any width constraint
 * (see RootLayout.tsx — that constraint now lives in ConstrainedLayout,
 * used only by the generator pages), so the Hero widens and centers
 * itself with a single ordinary `mx-auto` container — no breakout
 * hack, no `w-screen` escape trick needed.
 */

export interface HeroProps {
  className?: string;
}

export function Hero({ className }: HeroProps) {
  const primaryTool = TOOLS[0];

  return (
    <section
      aria-labelledby="hero-heading"
      className={cn("relative isolate overflow-hidden", className)}
    >
      {/* Static ambient background glow — no animation, no particles. */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px]",
          "bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(139,92,246,0.20),transparent_70%)]",
        )}
      />

      <div className="mx-auto w-full px-4 sm:px-6 lg:w-[94%] lg:max-w-[1600px] lg:px-8">
        <div
          className={cn(
            "grid grid-cols-1 items-center gap-12 pb-14 pt-6 sm:gap-14 sm:pb-18 sm:pt-8 md:pb-24 md:pt-10",
            "lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 xl:gap-24 lg:pb-22 lg:pt-12",
            "motion-safe:animate-fade-slide-up",
          )}
        >
          <div className="flex flex-col items-center gap-6 text-center lg:items-start lg:text-left">
            <HeroBadge />

            <h1
              id="hero-heading"
              className="text-4xl font-bold leading-tight tracking-tight text-content-primary sm:text-5xl md:text-6xl"
            >
              Create Better Content.
              <br />
              <span className="bg-gradient-to-r from-accent to-accent-muted bg-clip-text text-transparent">
                Faster. Smarter.
              </span>
              <br />
              <span className="bg-gradient-to-r from-accent to-accent-muted bg-clip-text text-transparent">
                AI Powered.
              </span>
            </h1>

            <p className="max-w-xl text-balance text-base text-content-secondary sm:text-lg">
              Generate captions, hooks, YouTube titles, thumbnail titles and descriptions
              using AI in seconds.
            </p>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Button
                to={primaryTool.path}
                variant="primary"
                className="w-full px-8 py-3.5 text-base font-semibold sm:w-auto"
              >
                Start Creating
              </Button>
              <Button
                href="#tools"
                variant="secondary"
                className="w-full px-8 py-3.5 text-base font-semibold sm:w-auto"
              >
                Explore Tools →
              </Button>
            </div>

            <HeroTrustIndicators />
          </div>

          <HeroPreviewCard />
        </div>
      </div>
    </section>
  );
}
