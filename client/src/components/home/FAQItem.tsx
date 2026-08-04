import { cn } from "@utils/cn";

/**
 * FAQItem — one reusable accordion card.
 *
 * Controlled by its parent (FAQSection owns which single item is open,
 * so only one can be expanded at a time) rather than managing its own
 * open state — this component just renders based on `isOpen` and calls
 * `onToggle` on click.
 *
 * The expand/collapse animation uses the `grid-template-rows: 0fr →
 * 1fr` technique (an inner `overflow-hidden` wrapper inside a grid
 * row that animates between "collapsed" and "content-sized") rather
 * than animating a fixed max-height — this animates smoothly to the
 * answer's actual height at any length or viewport size, with a plain
 * CSS transition and no JS height measurement.
 */

export interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

export function FAQItem({ question, answer, isOpen, onToggle }: FAQItemProps) {
  return (
    <div
  className={cn(
    "group rounded-xl border border-border bg-surface",
    "transition-all duration-300",
    "hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5",
    isOpen && "border-accent/50 shadow-lg shadow-accent/10",
  )}
>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className={cn(
          "flex w-full items-center justify-between gap-4 px-6 py-5 text-left",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-base",
        )}
      >
        <span className="font-medium text-content-primary">{question}</span>
        <span
          aria-hidden="true"
          className={cn(
            "flex h-6 w-6 shrink-0 items-center justify-center text-accent",
            "transition-all duration-300 ease-out",
            isOpen && "rotate-45",
          )}
        >
          <svg
            viewBox="0 0 16 16"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
          >
            <path d="M8 3v10M3 8h10" />
          </svg>
        </span>
      </button>

      <div
        className={cn(
          "grid transition-[grid-template-rows] duration-300 ease-out",
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-4 text-sm leading-relaxed text-content-secondary">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}
