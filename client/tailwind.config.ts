import type { Config } from "tailwindcss";

// Tailwind theme is intentionally narrow, mirroring the Design System &
// UI/UX Specification: a dark-first palette defined by ROLE, a single
// type family, a small type scale, and one consistent radius/spacing
// rhythm. Values below are placeholders (see constants/theme.ts for the
// single source of truth referenced by components) — no screens are
// being built yet, only the system that will constrain them later.
const config: Config = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: "#0B0F14", // Base / Background
        },
        surface: {
          DEFAULT: "#141A21", // Surface / Elevated Panel
        },
        accent: {
          DEFAULT: "#8B5CF6", // Primary Accent
          muted: "#4C4A8C", // Secondary Accent
        },
        content: {
          primary: "#F5F6F7", // Primary Text
          secondary: "#9AA3AE", // Secondary Text
        },
        state: {
          success: "#4ADE80",
          error: "#F87171",
        },
        border: {
          DEFAULT: "#232B34",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        sm: "8px",
        md: "12px",
        lg: "20px",
      },
      spacing: {
        18: "4.5rem",
      },
      // Phase 4.4 — Homepage Polish & Micro-Interactions.
      // One shared, subtle entrance animation (opacity + a small upward
      // slide) used by the Hero and the tool cards. Applied only via the
      // `motion-safe:` variant (built into Tailwind core, no plugin),
      // so it's fully inert for anyone with prefers-reduced-motion set.
      keyframes: {
        "fade-slide-up": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-slide-up": "fade-slide-up 500ms ease-out both",
      },
      // Named so every hover/focus transition in the product reaches
      // for the same value instead of drifting between the Tailwind
      // default (150ms) and hand-picked durations. Falls inside the
      // Design System's 150–250ms interaction range.
      transitionDuration: {
        DEFAULT: "200ms",
      },
    },
  },
  plugins: [],
};

export default config;
