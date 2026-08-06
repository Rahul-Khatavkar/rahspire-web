import { ROUTES } from "./routes";
/**
 * Data for the homepage's Footer section. The "Tools" column
 * deliberately has no entry here — it reads directly from the
 * existing `TOOLS` registry (constants/tools.ts) in FooterSection, so
 * there is exactly one place tool names/routes are defined, not two.
 *
 * Resources and Company links point at in-page anchors or are inert
 * placeholders: "Docs" and "Tips & Guides" have no page yet, and
 * "About Us" / "Contact" / "Privacy Policy" / "Terms of Use" have no
 * pages yet either — consistent with how Docs/FAQs were already
 * handled as placeholders in the navbar. "How It Works" and "FAQs"
 * link to those sections' existing heading ids on this same page.
 */

export interface FooterLink {
  label: string;
  href: string;
}

export const FOOTER_BRAND_DESCRIPTION =
  "Create Better Content. Faster. AI Powered. Built for creators, loved by creators.";

export const FOOTER_RESOURCE_LINKS: readonly FooterLink[] = [
  { label: "Docs", href: "#docs" },
  { label: "How It Works", href: "#how-it-works-heading" },
  { label: "Tips & Guides", href: "#" },
  { label: "FAQs", href: "#faq-heading" },
];

export const FOOTER_COMPANY_LINKS: readonly FooterLink[] = [
  { label: "About Us", href: ROUTES.about },
  { label: "Contact", href: ROUTES.contact },
  { label: "Privacy Policy", href: ROUTES.privacy },
  { label: "Terms of Use", href: ROUTES.terms },
];