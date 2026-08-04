import { Link } from "react-router-dom";
import { ROUTES } from "@constants/routes";

/**
 * NotFoundPage — catch-all for any unmatched route.
 *
 * Kept intentionally simple and calm, consistent with the product's
 * quiet, confident tone of microcopy (Design System, Section 19) —
 * no alarming language, just a clear way back.
 */

export function NotFoundPage() {
  return (
    <section className="flex flex-col items-center gap-3 py-16 text-center">
      <h1 className="text-2xl font-semibold text-content-primary">Page not found</h1>
      <p className="text-content-secondary">
        The page you are looking for does not exist.
      </p>
      <Link to={ROUTES.home} className="text-sm font-medium text-accent underline">
        Back to Rahspire
      </Link>
    </section>
  );
}
