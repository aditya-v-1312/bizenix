import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#09090B",        // Primary canvas — deep architectural obsidian
        surface: "#101014",    // Elevated surface
        surface2: "#16161C",   // Interactive / nested surface
        line: "rgba(255,255,255,0.08)",
        violet: {
          DEFAULT: "#7C3AED",
          bright: "#A78BFA",
          soft: "#8B5CF6",
          dim: "#5B21B6",
          glow: "#C4B5FD",
        },
        paper: "#FAFAFA",
        body: "#A1A1AA",
        mute: "#A1A1AA",
        mute2: "#71717A",
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      backgroundImage: {
        "grid-subtle":
          "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
        "radial-accent":
          "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(124,58,237,0.14) 0%, transparent 70%)",
      },
      backgroundSize: {
        grid: "64px 64px",
      },
      boxShadow: {
        card: "0 1px 0 rgba(255,255,255,0.04) inset, 0 20px 50px -20px rgba(0,0,0,0.7)",
        subtle: "0 0 0 1px rgba(255,255,255,0.08)",
      },
      letterSpacing: {
        tightest2: "-0.04em",
        tighter2: "-0.03em",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
