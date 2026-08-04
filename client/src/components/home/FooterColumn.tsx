import { Link } from "react-router-dom";
import { cn } from "@utils/cn";

/**
 * FooterColumn — one reusable footer link column (used for Tools,
 * Resources, and Company). A link whose `href` starts with "/" is
 * treated as an internal route and rendered with React Router's
 * `Link`; anything else (an in-page anchor or a not-yet-built page's
 * placeholder "#") is rendered as a plain anchor. This lets the same
 * component serve the real, routed Tools column and the placeholder
 * Resources/Company columns without two near-duplicate components.
 */

export interface FooterColumnLink {
  label: string;
  href: string;
}

export interface FooterColumnProps {
  title: string;
  links: readonly FooterColumnLink[];
}

const LINK_CLASSES = cn(
  "text-sm text-content-secondary transition-colors duration-200 ease-out hover:text-accent",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-base rounded-sm",
);

export function FooterColumn({ title, links }: FooterColumnProps) {
  return (
    <div className="flex flex-col gap-3">
     <h3 className="text-sm font-bold tracking-wide text-sm font-semibold">{title}</h3>
      <ul className="flex flex-col gap-2.5">
        {links.map((link) => (
          <li key={link.label}>
            {link.href.startsWith("/") ? (
              <Link to={link.href} className={LINK_CLASSES}>
                {link.label}
              </Link>
            ) : (
              <a href={link.href} className={LINK_CLASSES}>
                {link.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
