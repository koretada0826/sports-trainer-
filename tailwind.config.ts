import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        quest: {
          bg: "#0f172a",
          panel: "#1e293b",
          accent: "#a78bfa",
          pink: "#f472b6",
          mint: "#34d399",
          gold: "#fbbf24",
          text: "#f1f5f9",
          dim: "#94a3b8",
        },
      },
      fontFamily: {
        sans: ["system-ui", "-apple-system", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
