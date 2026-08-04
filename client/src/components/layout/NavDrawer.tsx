import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { APP_NAME, APP_TAGLINE, ROUTES, EXTRA_NAV_LINKS } from "@constants";
import { NavigationBar } from "@components/layout/NavigationBar";
import { GeminiBadge } from "@components/layout/GeminiBadge";
import { BoltIcon } from "@components/layout/BoltIcon";
import { CloseIcon } from "@components/layout/navIcons";
import { cn } from "@utils/cn";

const DRAWER_TITLE_ID = "nav-drawer-title";

export interface NavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NavDrawer({ isOpen, onClose }: NavDrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    function handleTabTrap(event: KeyboardEvent) {
      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      );

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleTabTrap);
    return () =>
      document.removeEventListener("keydown", handleTabTrap);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 md:hidden"
      aria-hidden={!isOpen}
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close menu"
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />

      {/* Drawer */}
      <div
  ref={panelRef}
  role="dialog"
  aria-modal="true"
  aria-labelledby={DRAWER_TITLE_ID}
  className={cn(
    "fixed top-0 right-0 h-dvh w-[85%] max-w-xs",
    "bg-base border-l border-border shadow-2xl",
    "flex flex-col overflow-hidden"
  )}
>
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-5 py-5">
          <Link
            to={ROUTES.home}
            onClick={onClose}
            className="flex items-center gap-2"
          >
            <BoltIcon />
            <span
              id={DRAWER_TITLE_ID}
              className="text-base font-semibold text-content-primary"
            >
              {APP_NAME}
            </span>
          </Link>

          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="rounded-sm p-2 text-content-primary"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          <p className="mb-6 text-xs text-content-secondary">
            {APP_TAGLINE}
          </p>

          <NavigationBar
            orientation="vertical"
            extraLinks={EXTRA_NAV_LINKS}
            onNavigate={onClose}
          />

          <div className="mt-8">
            <GeminiBadge />
          </div>
        </div>
      </div>
    </div>
  );
}