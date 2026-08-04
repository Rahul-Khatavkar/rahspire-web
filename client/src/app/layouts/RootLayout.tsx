import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Header } from "@components/layout/Header";
import { Footer } from "@components/layout/Footer";


/**
 * RootLayout — the Shell Module's visual frame.
 *
 * Every route in the application renders inside this layout via
 * React Router's nested-route <Outlet />. This is where
 * product-wide, persistent chrome lives (header, footer) so
 * individual pages never need to re-implement it.
 *
 * Navigation between the five tools is owned entirely by the Header
 * (which composes the shared NavigationBar for both its desktop row
 * and its mobile menu panel) — RootLayout does not render navigation
 * directly, so there is exactly one place that owns it.
 *
 * `<main>` deliberately applies NO width constraint and NO padding of
 * its own. Previously it hardcoded `max-w-3xl px-4 py-8`, which every
 * route inherited whether or not it wanted that width — correct for
 * the generator pages, wrong for the landing page. That constraint now
 * lives one level down, owned by whichever route group actually wants
 * it: `ConstrainedLayout` (generator pages + 404) applies it
 * explicitly, and the landing page (`HomePage`) manages its own
 * per-section width instead. See `src/app/routes.tsx` for how those
 * two groups are wired up.
 *
 * Per the Technical Architecture Specification (Section 3 — High-Level
 * Application Architecture), this file belongs entirely to the
 * Presentation Layer and holds no application state or generation
 * logic of its own.
 */

export function RootLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-base">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
