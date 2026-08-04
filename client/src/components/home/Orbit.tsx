// Orbit.tsx — PART 1

import {
  FaYoutube,
  FaInstagram,
  FaLinkedin,
  FaFacebook,
  FaPinterest,
  FaDiscord,
  FaXTwitter,
} from "react-icons/fa6";
import { SiTiktok } from "react-icons/si";
import type { IconType } from "react-icons";

type Platform = {
  icon: IconType;
  color: string;
  angle: number;
};

const PLATFORMS: Platform[] = [
  { icon: FaYoutube, color: "#FF0000", angle: 200 },
  { icon: FaInstagram, color: "#E1306C", angle: 228 },
  { icon: SiTiktok, color: "#111111", angle: 250 },
  { icon: FaLinkedin, color: "#0A66C2", angle: 285 },
  { icon: FaXTwitter, color: "#111111", angle: 325 },
  { icon: FaFacebook, color: "#1877F2", angle: 20 },
  { icon: FaPinterest, color: "#E60023", angle: 55 },
  { icon: FaDiscord, color: "#5865F2", angle: 155 },
];

const RX = 500;
const RY = 110;

export default function Orbit() {
  return (
    <div className="relative mx-auto h-[420px] w-full max-w-[1180px] overflow-hidden">

      {/* background glow */}

      <div className="absolute left-1/2 top-1/2 h-[220px] w-[1080px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-[90px]" />

      {/* orbit glow */}

      <div className="absolute left-1/2 top-1/2 h-[220px] w-[1000px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-300/20 shadow-[0_0_80px_rgba(59,130,246,.55)]" />

      {/* orbit */}

      <div className="absolute left-1/2 top-1/2 h-[210px] w-[1000px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-blue-300/80" />

      {PLATFORMS.map((platform, index) => {
        const Icon = platform.icon;

        const rad = (platform.angle * Math.PI) / 180;

        const x = 590 + RX * Math.cos(rad);
        const y = 210 + RY * Math.sin(rad);

        return (
          <div
            key={index}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{
              left: x,
              top: y,
            }}
          >
            <div
              className="flex h-14 w-14 items-center justify-center rounded-full"
              style={{
                background: platform.color,
                boxShadow: `0 0 25px ${platform.color}66`,
              }}
            >
              <Icon
                size={28}
                color="white"
              />
            </div>
          </div>
        );
      })}
            {/* center glow */}

      <div className="absolute left-1/2 top-1/2 h-[120px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-[60px]" />

      {/* stars */}

      {Array.from({ length: 40 }).map((_, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-white/40"
          style={{
            width: i % 4 === 0 ? 3 : 2,
            height: i % 4 === 0 ? 3 : 2,
            left: `${(i * 83) % 100}%`,
            top: `${(i * 57) % 90}%`,
          }}
        />
      ))}

      {/* top soft glow */}

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[170px] w-[1010px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 blur-sm opacity-40" />

      {/* bottom glow */}

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[210px] w-[1000px] -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_30px_80px_rgba(59,130,246,.35)]" />

    </div>
  );
}