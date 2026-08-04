/**
 * GeneratorHeader — shared title + description block.
 *
 * Every generator page opens with this exact structure: an <h1> and a
 * short supporting line. Kept as its own component (rather than inline
 * JSX per page) so heading level, spacing, and typography can never
 * drift between generators.
 */

export interface GeneratorHeaderProps {
  title: string;
  description: string;
}

export function GeneratorHeader({ title, description }: GeneratorHeaderProps) {
  return (
    <div className="flex flex-col gap-2">
      <h1 className="flex items-center gap-2 text-2xl font-semibold text-content-primary sm:text-3xl">
  {title}
  <span className="animate-pulse text-accent">✦</span>
</h1>
      <p className="max-w-xl text-content-secondary">{description}</p>
    </div>
  );
}
