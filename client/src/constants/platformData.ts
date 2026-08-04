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

export interface Platform {
  id: string;
  name: string;
  icon: IconType;
  color: string;

  /**
   * Position around the ellipse.
   * -180 = far left
   * 0    = top
   * 180  = far right
   */
  angle: number;
}

export const PLATFORM_DATA: Platform[] = [
  {
    id: "youtube",
    name: "YouTube",
    icon: FaYoutube,
    color: "#FF0000",
    angle: -140,
  },
  {
    id: "instagram",
    name: "Instagram",
    icon: FaInstagram,
    color: "#E1306C",
    angle: -105,
  },
  {
    id: "tiktok",
    name: "TikTok",
    icon: SiTiktok,
    color: "#111111",
    angle: -65,
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    icon: FaLinkedin,
    color: "#0A66C2",
    angle: -20,
  },
  {
    id: "x",
    name: "X",
    icon: FaXTwitter,
    color: "#111111",
    angle: 20,
  },
  {
    id: "facebook",
    name: "Facebook",
    icon: FaFacebook,
    color: "#1877F2",
    angle: 65,
  },
  {
    id: "pinterest",
    name: "Pinterest",
    icon: FaPinterest,
    color: "#E60023",
    angle: 105,
  },
  {
    id: "discord",
    name: "Discord",
    icon: FaDiscord,
    color: "#5865F2",
    angle: 140,
  },
];