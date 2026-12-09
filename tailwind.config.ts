import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "var(--theme-ink)",
        plum: "var(--theme-surface)",
        violet: { DEFAULT: "#58CC7D", neon: "#36B45E" },
        mist: "var(--theme-muted)",
      },
      fontFamily: { display: ["var(--font-fredoka)", "var(--font-pangolin)", "sans-serif"] },
      boxShadow: { glow: "0 4px 0 rgba(41,145,78,.28)" },
      borderRadius: { blob: "1.5rem" },
    },
  },
  plugins: [],
};
export default config;
