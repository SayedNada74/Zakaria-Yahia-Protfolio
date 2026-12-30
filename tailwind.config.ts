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
          "var(--font-space-grotesk)",
          "var(--font-alexandria)",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
        display: [
          "var(--font-syne)",
          "var(--font-el-messiri)",
          "var(--font-alexandria)",
          "sans-serif",
        ],
        arabic: [
          "var(--font-alexandria)",
          "system-ui",
          "sans-serif",
        ],
        arabicDisplay: [
          "var(--font-el-messiri)",
          "var(--font-alexandria)",
          "sans-serif",
        ],
        serif: [
          "var(--font-instrument-serif)",
          "var(--font-el-messiri)",
          "Georgia",
          "serif",
        ],
        mono: [
          "var(--font-jetbrains-mono)",
          "var(--font-space-grotesk)",
          "var(--font-alexandria)",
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
