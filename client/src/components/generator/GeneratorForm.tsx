import type { ReactNode } from "react";
import { Button } from "@components/ui/Button";
import { cn } from "@utils/cn";

/**
 * GeneratorForm — shared <form> chrome for every generator page.
 *
 * Owns exactly the parts that are identical across all future
 * generators: the native <form> element (so Enter-key submission
 * works for free), the responsive field grid, and the Generate button
 * with its disabled/loading behavior. The actual fields are passed in
 * as `children` — this component knows nothing about what a caption,
 * title, or description generator's fields look like.
 */

export interface GeneratorFormProps {
  children: ReactNode;
  onSubmit: () => void;
  isSubmitDisabled: boolean;
  isSubmitting: boolean;
  submitLabel?: string;
}

export function GeneratorForm({
  children,
  onSubmit,
  isSubmitDisabled,
  isSubmitting,
  submitLabel = "✨ Generate",
}: GeneratorFormProps) {
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
      noValidate
      className="flex flex-col gap-5"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">{children}</div>

      <Button
        type="submit"
        variant="primary"
        disabled={isSubmitDisabled || isSubmitting}
        aria-busy={isSubmitting}
       className={cn(
  "w-full sm:w-auto",
  "px-7 py-3",
  "transition-all duration-300",
  "hover:-translate-y-0.5",
  "hover:shadow-[0_0_30px_rgba(124,58,237,.35)]"
)}
      >
        {isSubmitting ? "⏳ Generating...\u2026" : submitLabel}
      </Button>
    </form>
  );
}
