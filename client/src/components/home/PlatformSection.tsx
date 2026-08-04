import { PLATFORMS } from "@constants/platforms";
import { PlatformOrbit } from "@components/home/PlatformOrbit";

/**
 * PlatformSection — "Trusted by Creators Everywhere."
 *
 * The orbit visual (PlatformOrbit) is purely decorative and marked
 * `aria-hidden`, so this component also renders a visually-hidden list
 * of the same platform names — the actual content ("Rahspire supports
 * these platforms") stays available to assistive technology even
 * though its visual presentation is a graphic, not a semantic list.
 */

export function PlatformSection() {
  return (
    <section
      aria-labelledby="platforms-heading"
      className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col items-center gap-3 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Trusted by Creators Everywhere
        </p>
        <h2
          id="platforms-heading"
          className="text-4xl font-bold tracking-tight text-content-primary sm:text-5xl"
        >
          Create content for all your favorite platforms
        </h2>
        <p className="max-w-2xl text-balance text-base leading-8 text-content-secondary sm:text-lg">
          Generate engaging content for YouTube, Instagram, TikTok, LinkedIn, Facebook,
          Pinterest, Discord and more—all from one place.
        </p>
      </div>

      <div className="mt-10">
        <PlatformOrbit />
      </div>

      <ul className="sr-only">
        {PLATFORMS.map((platform) => (
          <li key={platform.id}>{platform.name}</li>
        ))}
      </ul>
    </section>
  );
}
