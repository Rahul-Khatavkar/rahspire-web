/**
 * Extra, non-tool navigation links shown in the navbar alongside the
 * tool links — currently Docs and FAQs. Kept as a single constant so
 * the desktop navbar and the mobile drawer render the identical list
 * rather than each hardcoding it separately.
 *
 * Neither destination exists as a real page yet (out of scope for the
 * navbar-only task these were introduced in), so both point to an
 * in-page anchor placeholder rather than a route. Swapping in real
 * destinations later means editing only this file.
 */

export interface ExtraNavLink {
  label: string;
  href: string;
}

export const EXTRA_NAV_LINKS = [
  { label: "Docs", href: "/#docs" },
  { label: "FAQs", href: "/#faqs" },
];