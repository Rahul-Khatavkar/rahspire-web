import { PLATFORMS, type PlatformId } from "@constants/platforms";
import { PlatformIcon } from "@components/home/PlatformIcon";
import { cn } from "@utils/cn";

/**
 * PlatformOrbit — the glowing ellipse with platform icons arranged on
 * it, matching the approved reference image. Not a card grid: one
 * thin, flat elliptical ring with all eight icons following its upper
 * arc, each sitting exactly on the curve.
 *
 * All eight icon positions are computed from a single ellipse
 * (cx=50, cy=50, rx=47, ry=23, in percentage units) so they trace the
 * SAME curve the ring itself is drawn with — the ring's CSS inset
 * values below (`inset-x-[3%] inset-y-[27%]`) describe that exact
 * ellipse's bounding box. The eight points are NOT evenly spaced by
 * angle: the two end gaps (YouTube–Instagram, Pinterest–Discord) use a
 * wider 30° step while the five middle gaps use a slightly tighter 24°
 * step (down from an even 25.71° split), so the ends read as more
 * open while the middle four stay visually almost unchanged. Both the
 * ring and the icons live inside one relatively-positioned container
 * and are positioned with plain percentages, so they scale together at
 * any viewport size with nothing that can drift out of alignment or
 * detach.
 *
 * The ring itself is a CSS border ellipse (border-radius: 50%) rather
 * than an SVG stroke: an SVG ellipse stretched to a wide, non-square
 * box via `preserveAspectRatio="none"` scales its stroke width
 * unevenly (thicker along the top/bottom than the sides), which reads
 * as fuzzy rather than clean. A CSS border keeps a uniform, crisp
 * hairline all the way around regardless of the box's aspect ratio.
 * The front/bottom illumination is a second, downward-offset shadow on
 * that same ring element (not a separate glow shape), so the light
 * reads as part of the ring rather than a distinct highlight sitting
 * on top of it.
 */

interface OrbitPosition {
  id: PlatformId;
  left: number;
  top: number;
}

// Points on the ellipse cx=50 cy=50 rx=47 ry=23 (in %). Angular gaps:
// 30° (YouTube–Instagram), 24°, 24°, 24°, 24°, 24° (the five middle
// gaps), 30° (Pinterest–Discord) — summing to 180° across the arc.
const ORBIT_POSITIONS: readonly OrbitPosition[] = [
  { id: "youtube", left: 3, top: 50 },
  { id: "instagram", left: 9.3, top: 38.5 },
  { id: "tiktok", left: 22.4, top: 31.4 },
  { id: "linkedin", left: 40.2, top: 27.5 },
  { id: "x", left: 59.8, top: 27.5 },
  { id: "facebook", left: 77.6, top: 31.4 },
  { id: "pinterest", left: 90.7, top: 38.5 },
  { id: "discord", left: 97, top: 50 },
];

const STAR_POSITIONS: ReadonlyArray<{
  left: number;
  top: number;
  size: number;
  opacity: number;
}> = [
  { left: 4, top: 10, size: 2, opacity: 0.5 },
  { left: 12, top: 78, size: 1.5, opacity: 0.3 },
  { left: 22, top: 92, size: 2, opacity: 0.35 },
  { left: 30, top: 5, size: 1.5, opacity: 0.3 },
  { left: 45, top: 95, size: 2, opacity: 0.4 },
  { left: 58, top: 8, size: 1.5, opacity: 0.3 },
  { left: 70, top: 90, size: 2, opacity: 0.3 },
  { left: 80, top: 4, size: 1.5, opacity: 0.4 },
  { left: 90, top: 94, size: 2, opacity: 0.3 },
  { left: 96, top: 15, size: 1.5, opacity: 0.5 },
];

export function PlatformOrbit() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto h-[170px] w-full max-w-3xl sm:h-[200px] md:h-[230px]"
    >
      {/* Subtle background stars — static, decorative only. */}
      {STAR_POSITIONS.map((star, index) => (
        <span
          key={index}
          className="absolute rounded-full bg-content-primary"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: star.size,
            height: star.size,
            opacity: star.opacity,
          }}
        />
      ))}

      {/* Ambient blue-purple glow behind the whole ring. */}
      <div
        className={cn(
          "pointer-events-none absolute inset-0 -z-10",
          "bg-[radial-gradient(ellipse_75%_65%_at_50%_58%,rgba(139,92,246,0.45),rgba(99,102,241,0.22)_48%,transparent_78%)]",
          "blur-3xl",
        )}
      />
                      
       

      {/* The ring: a thin, sharp CSS border ellipse. Its own shadow
          carries both the all-around glow and a downward-offset
          component so the front/bottom edge reads as naturally
          illuminated — no separate highlight shape layered on top. */}
      <div
        className={cn(
          "absolute inset-x-[3%] inset-y-[27%] rounded-[50%]",
          "border-[0.75px] border-[color:rgba(196,181,253,0.95)]",
          "shadow-[0_0_22px_1px_rgba(167,139,250,0.60),0_14px_34px_-8px_rgba(167,139,250,0.75)]",
        )}
      />
      <div
  aria-hidden="true"
  className={cn(
    "pointer-events-none absolute left-1/2 top-[71%]",
    "-translate-x-1/2 -translate-y-1/2",
    "h-16 w-[54%] rounded-full",
    "bg-[radial-gradient(ellipse_at_center,rgba(196,181,253,1)_0%,rgba(129,140,248,0.72)_40%,rgba(99,102,241,0.28)_65%,transparent_100%)]",
    "blur-[30px]",
  )}
/>

      {/* Icons, positioned in the same coordinate space as the ring above. */}
      {ORBIT_POSITIONS.map((position) => {
        const platform = PLATFORMS.find((p) => p.id === position.id);
        if (!platform) return null;

        return (
          <div
            key={position.id}
            className="absolute -translate-x-1/2 -translate-y-1/2 transition-transform duration-200 ease-out hover:scale-110"
            style={{ left: `${position.left}%`, top: `${position.top}%` }}
          >
            <PlatformIcon platformId={platform.id} />
          </div>
        );
      })}
    </div>
  );
}
