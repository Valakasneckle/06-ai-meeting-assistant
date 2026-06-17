import type { Config } from "tailwindcss";

/**
 * MeetMind AI uses Tailwind CSS v4 with design tokens defined in app/globals.css (@theme).
 * This file documents the project theme for tooling compatibility and portfolio clarity.
 */
const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#0f172a",
        brand: {
          blue: "#0369a1",
          cyan: "#0ea5e9",
          violet: "#8b5cf6",
          bg: "#f8fafc",
        },
      },
      fontFamily: {
        sans: ["Plus Jakarta Sans", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
