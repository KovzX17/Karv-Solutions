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
        // "Private-office at midnight" — deep navy canvas, warm ivory ink,
        // champagne-gold as the house accent. Each vertical layers its own
        // accent on top via the --accent CSS variable (see globals.css).
        canvas: "#070B16", // deep midnight navy-black
        canvas2: "#0B1020", // slightly lifted panels
        ink: "#F4F1EA", // warm ivory
        muted: "#9AA3B8", // cool grey-blue for secondary text
        gold: "#E9C46A", // house accent — champagne gold
        goldBright: "#F6DFA0",
        goldDeep: "#B8893A",
        surface: "#0D1324",
        panel: "#0E1424",
        hairline: "rgba(244,241,234,0.10)",
        hairlineStrong: "rgba(244,241,234,0.18)",
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "ui-serif", "Georgia", "serif"],
        sans: ["var(--font-body)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        gold: "0 0 60px 0 rgba(233,196,106,0.22)",
        goldSm: "0 0 26px 0 rgba(233,196,106,0.20)",
        card: "0 20px 60px -20px rgba(0,0,0,0.6)",
        accent: "0 0 60px 0 rgba(var(--accent-rgb),0.28)",
        accentSm: "0 0 24px 0 rgba(var(--accent-rgb),0.24)",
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
