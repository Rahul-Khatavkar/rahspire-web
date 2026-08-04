import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Hero } from "@components/home/Hero";
import { PlatformSection } from "@components/home/PlatformSection";
import { WhyChooseSection } from "@components/home/WhyChooseSection";
import { HowItWorksSection } from "@components/home/HowItWorksSection";
import { StatsSection } from "@components/home/StatsSection";
import { FAQSection } from "@components/home/FAQSection";
import { FooterSection } from "@components/home/FooterSection";
import { ToolCard } from "@components/home/ToolCard";
import { TOOLS } from "@constants/tools";
import { APP_DESCRIPTION } from "@constants/app";

/**
 * HomePage — the product's entry point.
 *
 * Per the PRD's User Journey (Section 11) and the Design System's
 * Navigation Guidelines, every one of the five tools must be reachable
 * from here in a single interaction. This page reads entirely from the
 * TOOLS registry, so a sixth tool added in a future version appears
 * automatically without any change to this file.
 *
 * Phase 4.2 added the Hero above the tool grid. The Hero owns the
 * page's one <h1> ("Create Better Content. Faster."), so the grid's own
 * heading is <h2> and each card's tool name is <h3>.
 *
 * Phase 4.3 upgrades the grid items to the premium ToolCard component
 * (see src/components/home/ToolCard.tsx) and widens the grid to three
 * columns on large screens. Content, routes, and the overall page
 * structure (Hero above grid, `id="tools"` anchor target) are unchanged.
 *
 * Phase 4.4 (polish only): the gap between Hero and the tool grid now
 * scales in one extra step across breakpoints for a smoother vertical
 * rhythm, and each ToolCard receives its position so the grid's shared
 * entrance animation can stagger gently left-to-right, top-to-bottom.
 *
 * Layout refactor: RootLayout's `<main>` no longer applies any width
 * constraint (that's now ConstrainedLayout's job, used only by the
 * generator pages — see routes.tsx), so this page is responsible for
 * its own layout. The Hero manages its own wide, ~88%-viewport
 * container internally. The tool grid below reproduces the width and
 * padding `<main>` used to provide (`max-w-3xl px-4`) directly on its
 * own `<section>`, so it reads exactly as before even though the
 * shared shell no longer imposes that width globally.
 */

export function HomePage() {
  const location = useLocation();

useEffect(() => {
  if (!location.hash) return;

  const id = location.hash.substring(1);

  // Wait until the page has rendered, then scroll.
  requestAnimationFrame(() => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });
}, [location]);
  return (
    <div className="flex flex-col gap-12 sm:gap-14 md:gap-16">
      <Hero />

      <PlatformSection />

      <WhyChooseSection />

      <HowItWorksSection />

      <section
        aria-labelledby="tools-heading"
        id="tools"
       className="mx-auto w-full max-w-7xl scroll-mt-24 px-4 pb-8 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col gap-8">
          <div className="flex flex-col items-center text-center">
  <h2
    id="tools-heading"
    className="text-3xl font-bold text-content-primary sm:text-4xl"
  >
    Our <span className="text-accent">AI Tools</span>
  </h2>

  <p className="mt-3 max-w-2xl text-balance text-content-secondary">
    {APP_DESCRIPTION}
  </p>
</div>

          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {TOOLS.map((tool, index) => (
              <li key={tool.id} className="h-full">
                <ToolCard tool={tool} index={index} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <StatsSection />

      <FAQSection />

      <FooterSection />
    </div>
  );
}
