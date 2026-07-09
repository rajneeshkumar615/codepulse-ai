import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",

  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        background: "#09090B",
        card: "#18181B",
        border: "#27272A",
        foreground: "#FAFAFA",

        success: "#22C55E",
        info: "#3B82F6",
        accent: "#A855F7",
        warning: "#F97316",
        danger: "#EF4444",
      },

      fontFamily: {
        display: [
          "var(--font-geist-sans)",
          "Inter Tight",
          "sans-serif",
        ],

        sans: [
          "var(--font-inter)",
          "sans-serif",
        ],

        mono: [
          "var(--font-jetbrains-mono)",
          "JetBrains Mono",
          "monospace",
        ],
      },

      animation: {
        "border-rotate":
          "border-rotate 6s linear infinite",
      },

      keyframes: {
        "border-rotate": {
          "0%": {
            "--angle": "0deg",
          },
          "100%": {
            "--angle": "360deg",
          },
        },
      },
    },
  },

  plugins: [],
};

export default config;