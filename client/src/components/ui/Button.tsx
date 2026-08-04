import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Link, type LinkProps } from "react-router-dom";
import { cn } from "@utils/cn";

/**
 * Button — shared Primitive Component.
 *
 * Per the Design System (Section 9 — Button Styles) there are exactly
 * three button roles: primary, secondary, and tertiary/text, and touch
 * targets must stay generously sized for mobile use. Every tool (and,
 * as of Phase 4.2, the Hero section) composes this one component
 * rather than styling its own buttons or links.
 *
 * A call-to-action is sometimes a route change (e.g. "Start Creating"
 * → a tool page) and sometimes an in-page anchor (e.g. "Explore Tools"
 * → the tool grid further down the homepage). Rather than duplicating
 * this component's variant styling in separate Link/anchor components,
 * Button renders as the right element for the job while keeping one
 * single source of truth for what each variant looks like:
 *   - no `to` / `href`  → a native <button> (default; form actions, etc.)
 *   - `to="/some-route"` → a React Router <Link> (internal navigation)
 *   - `href="#anchor"`   → a plain <a> (in-page anchors, external links)
 *
 * Phase 4.4 (polish only): added a one-pixel hover lift and a slight
 * press-down scale on `:active`, mirroring the tactile feel already
 * established on ToolCard, plus an explicit disabled override so a
 * disabled button never appears to lift or press. The transition list
 * is scoped to only the properties that actually change (color,
 * background, border, opacity, transform) rather than `transition-all`,
 * so this stays cheap to animate.
 */

export type ButtonVariant = "primary" | "secondary" | "tertiary";

interface ButtonBaseProps {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = ButtonBaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { to?: undefined; href?: undefined };

type ButtonAsRouteLink = ButtonBaseProps &
  Omit<LinkProps, "className" | "children"> & { to: string; href?: undefined };

type ButtonAsAnchor = ButtonBaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; to?: undefined };

export type ButtonProps = ButtonAsButton | ButtonAsRouteLink | ButtonAsAnchor;

const VARIANT_BASE_CLASSES: Record<ButtonVariant, string> = {
  primary: "bg-accent text-content-primary hover:opacity-90",
  secondary:
    "border border-border text-content-primary hover:border-accent hover:bg-surface",
  tertiary: "text-content-secondary hover:text-content-primary",
};

const SHARED_CLASSES =
  "inline-flex items-center justify-center rounded-sm px-4 py-2 text-sm font-medium " +
  "transition-[color,background-color,border-color,opacity,transform] ease-out " +
  "hover:-translate-y-px active:translate-y-0 active:scale-[0.98] " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-base " +
  "disabled:pointer-events-none disabled:opacity-50 disabled:hover:translate-y-0 disabled:active:scale-100";

export function Button({
  variant = "primary",
  className,
  children,
  ...rest
}: ButtonProps) {
  const classes = cn(SHARED_CLASSES, VARIANT_BASE_CLASSES[variant], className);

  if ("to" in rest && rest.to) {
    const { to, ...linkRest } = rest;
    return (
      <Link to={to} className={classes} {...linkRest}>
        {children}
      </Link>
    );
  }

  if ("href" in rest && rest.href) {
    const { href, ...anchorRest } = rest;
    return (
      <a href={href} className={classes} {...anchorRest}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
