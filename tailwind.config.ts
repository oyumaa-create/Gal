import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B0A12",
        plum: "#171126",
        violet: { DEFAULT: "#8B5CF6", neon: "#A855F7" },
        mist: "#E5E3EE",
      },
      fontFamily: { display: ["var(--font-fredoka)", "var(--font-nunito)", "sans-serif"] },
      boxShadow: { glow: "0 0 24px rgba(139,92,246,.45)" },
      borderRadius: { blob: "1.5rem" },
    },
  },
  plugins: [],
};
export default config;
