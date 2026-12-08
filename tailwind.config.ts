import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#243B30",
        plum: "#FFFFFF",
        violet: { DEFAULT: "#58CC7D", neon: "#36B45E" },
        mist: "#587064",
      },
      fontFamily: { display: ["var(--font-fredoka)", "var(--font-nunito)", "sans-serif"] },
      boxShadow: { glow: "0 4px 0 rgba(41,145,78,.28)" },
      borderRadius: { blob: "1.5rem" },
    },
  },
  plugins: [],
};
export default config;
