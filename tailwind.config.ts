import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Space Grotesk",
          "Alexandria",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
        display: [
          "Syne",
          "El Messiri",
          "Alexandria",
          "sans-serif",
        ],
        arabic: [
          "Alexandria",
          "system-ui",
          "sans-serif",
        ],
        arabicDisplay: [
          "El Messiri",
          "Alexandria",
          "sans-serif",
        ],
        serif: [
          "Instrument Serif",
          "El Messiri",
          "Georgia",
          "serif",
        ],
        mono: [
          "JetBrains Mono",
          "Space Grotesk",
          "Alexandria",
          "ui-monospace",
          "SFMono-Regular",
          "monospace",
        ],
      },
      colors: {
        sandstone: "#F3F0EA",
        obsidian: "#121110",
        carbon: "#0B0B0C",
        alabaster: "#F2EFE9",
        vermilion: "#D94E28",
        cobalt: "#1E40AF",
      },
    },
  },
  plugins: [],
};

export default config;
