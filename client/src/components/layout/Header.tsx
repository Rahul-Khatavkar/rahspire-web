import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { APP_NAME, APP_TAGLINE, ROUTES, EXTRA_NAV_LINKS } from "@constants";
import { NavigationBar } from "@components/layout/NavigationBar";
import { NavDrawer } from "@components/layout/NavDrawer";
import { GeminiBadge } from "@components/layout/GeminiBadge";
import { BoltIcon } from "@components/layout/BoltIcon";
import { MenuIcon } from "@components/layout/navIcons";
import { cn } from "@utils/cn";

/**
 * Header — the premium landing-page navbar.
 *
 * Built to match the approved homepage mockup exactly: a three-column
 * row (logo + tagline / centered tool nav / Docs, FAQs, and the Gemini
 * badge), sticky with a subtle blur while scrolling, purple hover and
 * active states, and a slide-in drawer on mobile carrying the same
 * links. Present on every route via RootLayout.
 *
 * Layout notes:
 *   - The center nav is wrapped in `overflow-x-auto no-scrollbar` as a
 *     safety net: at typical desktop widths it reads as one clean row
 *     exactly like the mockup, and on narrower desktop widths where
 *     five tool names plus Docs/FAQs genuinely can't fit, it scrolls
 *     horizontally within its own row instead of ever wrapping to a
 *     second row.
 *   - Docs and FAQs don't have real destinations yet (out of scope for
 *     this navbar-only task) — see `constants/navigation.ts`.
 */

const MOBILE_MENU_ID = "mobile-navigation";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  // Close the mobile drawer whenever the route changes, so navigating
  // to a tool never leaves a stale open drawer behind.
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  // Close on Escape and return focus to the toggle button, per standard
  // disclosure-widget accessibility behavior.
  useEffect(() => {
    if (!isMenuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-base/80 backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto flex max-w-[1600px] items-center gap-6 px-8 py-4 sm:px-10 lg:px-12">
        <Link
  to={ROUTES.home}
  onClick={(e) => {
    if (window.location.pathname === ROUTES.home) {
      e.preventDefault();

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }}
  className={cn(
            "flex shrink-0 flex-col justify-center gap-0.5 rounded-sm leading-none",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-base",
          )}
        >
          <span className="flex items-center gap-1.5">
            <BoltIcon />
            <span className="text-base font-semibold text-content-primary">
              {APP_NAME}
            </span>
          </span>
          <span className="hidden text-[11px] text-content-secondary sm:block">
            {APP_TAGLINE}
          </span>
        </Link>

        {/* Center navigation — hidden below md, never wraps to a second
            row: it scrolls horizontally in the rare case it can't fit. */}
        <div className="hidden min-w-0 flex-1 justify-center md:flex">
          <NavigationBar
            orientation="horizontal"
            className="no-scrollbar min-w-0 overflow-x-auto"
          />
        </div>

        {/* Right side: Docs/FAQs + Gemini badge — hidden below md. */}
        <div className="hidden flex-shrink-0 items-center gap-6 md:flex">
          <ul className="flex items-center gap-1">
            {EXTRA_NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={cn(
                    "block whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium",
                    "text-content-secondary transition-[color,box-shadow] duration-200 ease-out",
                    "hover:text-accent hover:shadow-[0_0_16px_-2px] hover:shadow-accent/40",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-base",
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <GeminiBadge />
        </div>

        {/* Mobile menu toggle — hidden on md and up. */}
        <button
          ref={toggleButtonRef}
          type="button"
          className={cn(
            "ml-auto inline-flex items-center justify-center rounded-sm p-2 text-content-primary md:hidden",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-base",
          )}
          aria-expanded={isMenuOpen}
          aria-controls={MOBILE_MENU_ID}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <MenuIcon />
        </button>
      </div>

     {isMenuOpen && (
  <NavDrawer
    isOpen={isMenuOpen}
    onClose={() => setIsMenuOpen(false)}
  />
)}
    </header>
  );
}
