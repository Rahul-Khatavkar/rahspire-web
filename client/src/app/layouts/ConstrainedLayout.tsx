import { Outlet } from "react-router-dom";

/**
 * ConstrainedLayout — the narrow, centered content container.
 *
 * This is exactly what RootLayout's `<main>` used to hardcode for
 * every route (`max-w-3xl px-4 py-8`), now scoped to only the routes
 * that actually want it: the five generator pages, plus the 404 page.
 * Nested as a pathless layout route in `routes.tsx` — it has no path
 * of its own, so no route was renamed or moved.
 *
 * Per the Design System (Section 6 — Spacing & Layout Principles), a
 * generator's working area should stay narrow and centered rather than
 * stretched full-width — that principle now lives here, explicitly,
 * instead of being an accident of the shared shell.
 */

export function ConstrainedLayout() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8">
      <Outlet />
    </div>
  );
}
