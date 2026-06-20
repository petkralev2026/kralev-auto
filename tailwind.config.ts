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
        // --- Kralev Auto token system -----------------------------------
        // A "digital showroom at dusk" palette: near-black surfaces lit by
        // a single brushed-gold accent (a quiet nod to "Kralev" / "king").
        charcoal: {
          950: "#0B0B0D", // page background
          900: "#141416", // raised surfaces / cards
          800: "#1D1D20", // borders, dividers, input fields
          700: "#2A2A2E", // hover surfaces
        },
        ivory: {
          DEFAULT: "#F2EFEA", // primary text — warm off-white, not pure #fff
          dim: "#C9C7C2",
        },
        muted: "#9C9CA3", // secondary text
        gold: {
          DEFAULT: "#C9A463", // primary accent
          light: "#E3C98C",
          deep: "#8E6F3E", // hover / gradient end
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-body)", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.28em",
      },
      borderRadius: {
        sm: "3px",
        DEFAULT: "4px",
        md: "6px",
        lg: "8px",
      },
      boxShadow: {
        gold: "0 0 0 1px rgba(201,164,99,0.4)",
        lift: "0 24px 48px -24px rgba(0,0,0,0.6)",
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #E3C98C 0%, #C9A463 45%, #8E6F3E 100%)",
        "horizon-line": "linear-gradient(90deg, transparent 0%, #C9A463 50%, transparent 100%)",
        "scrim-b": "linear-gradient(180deg, transparent 0%, rgba(11,11,13,0.92) 85%, #0B0B0D 100%)",
        "scrim-t": "linear-gradient(0deg, transparent 0%, rgba(11,11,13,0.85) 100%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "draw-line": {
          "0%": { transform: "scaleX(0)" },
          "100%": { transform: "scaleX(1)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.16,1,0.3,1) forwards",
        "draw-line": "draw-line 1.1s cubic-bezier(0.16,1,0.3,1) forwards",
      },
      maxWidth: {
        "8xl": "90rem",
      },
    },
  },
  plugins: [],
};

export default config;
