import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        coral: { DEFAULT: "#FF6B3D", deep: "#E24B22" },
        amber: { DEFAULT: "#FFB23E", deep: "#FF9425" },
        glow: { DEFAULT: "#2FE6C8", teal: "#19C2A8" },
        sky: "#4DA8FF",
        ink: "#241324",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
