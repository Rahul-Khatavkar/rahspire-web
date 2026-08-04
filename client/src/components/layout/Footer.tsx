import { Link } from "react-router-dom";
import { APP_NAME, ROUTES } from "@constants";
import { cn } from "@utils/cn";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-[1700px] flex-col gap-3 px-6 py-6 text-xs text-content-secondary sm:flex-row sm:items-center sm:justify-between">
<div
  className={cn(
    "flex flex-col items-center gap-3 text-center",
    "sm:flex-row sm:justify-between sm:text-left",
    "w-full"
  )}
>
  <span>
    © {year} {APP_NAME}. All rights reserved.
  </span>

  <span className="text-content-secondary">
    Made with ❤️ for creators
  </span>

  <Link
    to={ROUTES.home}
    className={cn(
      "rounded-sm font-medium underline-offset-2",
      "transition-colors duration-200",
      "hover:text-accent hover:underline",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-base",
    )}
  >
    Back to homepage
  </Link>
</div>
       

      </div>
    </footer>
  );
}