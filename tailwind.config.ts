import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // "Gallery white" — a soft lavender-white canvas with near-black violet
        // ink and a single vivid violet as the house accent. Each vertical layers
        // its own accent on top via the --accent CSS variable (see globals.css).
        canvas: "#F6F5FC", // soft lavender-white page
        canvas2: "#FFFFFF", // pure-white lifted panels/cards
        ink: "#1A1626", // near-black with a violet undertone
        muted: "#605B73", // slate for secondary text (AA on white)
        brand: "#7C3AED", // house accent — violet
        brandBright: "#A78BFA",
        brandDeep: "#6D28D9",
        surface: "#FFFFFF",
        panel: "#FFFFFF",
        hairline: "rgba(26,22,38,0.08)",
        hairlineStrong: "rgba(26,22,38,0.14)",
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "ui-serif", "Georgia", "serif"],
        sans: ["var(--font-body)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        brand: "0 18px 40px -18px rgba(124,58,237,0.45)",
        brandSm: "0 10px 24px -12px rgba(124,58,237,0.40)",
        card: "0 22px 50px -28px rgba(26,22,38,0.22)",
        accent: "0 18px 40px -16px rgba(var(--accent-rgb),0.42)",
        accentSm: "0 10px 24px -12px rgba(var(--accent-rgb),0.36)",
      },
      keyframes: {
        grain: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "10%": { transform: "translate(-5%, -5%)" },
          "30%": { transform: "translate(3%, -8%)" },
          "50%": { transform: "translate(-4%, 4%)" },
          "70%": { transform: "translate(6%, 3%)" },
          "90%": { transform: "translate(-3%, 6%)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        aurora: {
          "0%, 100%": { transform: "translate(0,0) scale(1)" },
          "33%": { transform: "translate(4%,-3%) scale(1.08)" },
          "66%": { transform: "translate(-3%,4%) scale(0.96)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        grain: "grain 8s steps(6) infinite",
        pulseGlow: "pulseGlow 4s ease-in-out infinite",
        floaty: "floaty 7s ease-in-out infinite",
        aurora: "aurora 18s ease-in-out infinite",
        marquee: "marquee 32s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
