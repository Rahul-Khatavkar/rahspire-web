/**
 * HeroPreviewCard — the visual preview card beside the Hero's headline.
 *
 * Purely illustrative: a static, hard-coded example of what a
 * generated title looks like, matching the approved homepage mockup.
 * It is NOT wired to Gemini, does not call any API, and holds no
 * live data — `aria-hidden` for that same reason, so assistive
 * technology doesn't announce example content as if it were real.
 *
 * Glassmorphism treatment: a translucent, blurred surface with a soft
 * border and shadow — the same restrained "used sparingly" glass
 * language already established elsewhere in the product, applied here
 * to the one surface designed to showcase it.
 */

export function HeroPreviewCard() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-md lg:max-w-lg lg:mx-0">
      
      {/* Outer Orbit */}
<div
  className="
    pointer-events-none
    absolute
    -z-10
    top-1/2
    -translate-y-1/2
    rounded-full
    border
    border-accent/12

    h-[220px] w-[220px] -right-20
    sm:h-[280px] sm:w-[280px] sm:-right-16
    lg:h-[380px] lg:w-[380px] lg:-right-12
  "
/>

{/* Inner Orbit */}
<div
  className="
    pointer-events-none
    absolute
    -z-10
    top-1/2
    -translate-y-1/2
    rounded-full
    border
    border-accent/20

    h-[160px] w-[160px] -right-6
    sm:h-[220px] sm:w-[220px] sm:-right-4
    lg:h-[280px] lg:w-[280px] lg:-right-4
  "
/>

      <div
        className={
          "pointer-events-none absolute -inset-6 -z-10 rounded-lg bg-accent/20 blur-3xl"
        }
      />
      
      <div
        className={
          "rounded-lg border border-border bg-surface/60 p-6 shadow-2xl shadow-black/40 " +
          "backdrop-blur-xl sm:p-8"
        }
      >
        <div className="flex items-center justify-between">
  <div className="flex gap-1.5">
    <span className="h-2.5 w-2.5 rounded-full bg-content-secondary/30" />
    <span className="h-2.5 w-2.5 rounded-full bg-content-secondary/30" />
    <span className="h-2.5 w-2.5 rounded-full bg-content-secondary/30" />
  </div>

  <div className="relative">
    <div className="absolute inset-0 rounded-full bg-accent/40 blur-xl animate-pulse" />

    <span className="relative text-5xl text-white drop-shadow-[0_0_18px_rgba(139,92,246,0.95)]">
      ✦
    </span>
  </div>
</div>

        <p className="mt-5 text-xs font-medium uppercase tracking-wide text-content-secondary">
          AI Generated Title
        </p>
        <p className="mt-2 text-xl font-semibold leading-snug text-content-primary sm:text-2xl">
          7 Editing Tricks Every Beginner Should Know
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          <span className="inline-flex items-center rounded-full bg-state-success/10 px-3.5 py-1.5 text-sm font-medium text-state-success">
            High Score
          </span>
          <span className="inline-flex items-center rounded-full bg-sky-500/10 px-3.5 py-1.5 text-sm font-medium text-sky-400 border border-sky-500/20">
  SEO Friendly
</span>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <span className="rounded-full border border-fuchsia-500/20 bg-fuchsia-500/10 px-3.5 py-1.5 text-sm text-fuchsia-300">
  Engaging
</span>
          <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3.5 py-1.5 text-sm text-cyan-300">
  Click-Worthy
</span>
          <span className="rounded-full border border-orange-500/20 bg-orange-500/10 px-3.5 py-1.5 text-sm text-orange-300">
  Viral Potential
</span>
        </div>
      </div>
    </div>
  );
}
