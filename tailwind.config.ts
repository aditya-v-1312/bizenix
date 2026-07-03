import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0A0A0F",        // primary background — near-black, blue-violet tint, not flat #000
        surface: "#111116",     // card / panel background
        surface2: "#17171F",    // elevated panel background
        line: "rgba(255,255,255,0.08)",
        violet: {
          DEFAULT: "#7C3AED",
          bright: "#A78BFA",
          dim: "#5B21B6",
          glow: "#C4B5FD",
        },
        paper: "#FAFAFA",
        mute: "#8B8B99",
        mute2: "#5C5C6B",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "grid-blueprint":
          "linear-gradient(rgba(124,58,237,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.08) 1px, transparent 1px)",
        "radial-fade":
          "radial-gradient(circle at center, rgba(124,58,237,0.25) 0%, transparent 70%)",
      },
      backgroundSize: {
        grid: "48px 48px",
      },
      boxShadow: {
        glow: "0 0 40px rgba(124,58,237,0.35)",
        "glow-sm": "0 0 20px rgba(124,58,237,0.25)",
        card: "0 8px 30px rgba(0,0,0,0.4)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      letterSpacing: {
        tightest2: "-0.045em",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
