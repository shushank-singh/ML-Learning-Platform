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
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        surface: {
          base: "var(--surface-base)",
          elevated: "var(--surface-elevated)",
          subtle: "var(--surface-subtle)",
          muted: "var(--surface-muted)",
        },
        hairline: {
          DEFAULT: "var(--border-hairline)",
          strong: "var(--border-strong)",
        },
        wing: {
          accent: "var(--wing-accent)",
          secondary: "var(--wing-accent-2)",
          soft: "var(--wing-accent-soft)",
          border: "var(--wing-accent-border)",
        },
        brand: {
          50: "#eef2ff",
          100: "#e0e7ff",
          200: "#c7d2fe",
          300: "#a5b4fc",
          400: "#818cf8",
          500: "#6366f1",
          600: "#4f46e5",
          700: "#4338ca",
          800: "#3730a3",
          900: "#312e81",
        },
        math: {
          light: "#f0fdf4",
          border: "#86efac",
          text: "#166534",
          darkBg: "#052e16",
          darkBorder: "#15803d",
        },
        accent: {
          cyan: "#06b6d4",
          emerald: "#10b981",
          amber: "#f59e0b",
          rose: "#f43f5e",
          violet: "#8b5cf6",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "Fira Code", "Courier New", "monospace"],
      },
      fontSize: {
        display: ["var(--text-display)", { lineHeight: "1.08", letterSpacing: "-0.032em" }],
        h1: ["var(--text-h1)", { lineHeight: "1.12", letterSpacing: "-0.028em" }],
        h2: ["var(--text-h2)", { lineHeight: "1.18", letterSpacing: "-0.022em" }],
        h3: ["var(--text-h3)", { lineHeight: "1.28", letterSpacing: "-0.015em" }],
      },
      boxShadow: {
        "apple-xs": "var(--shadow-xs)",
        "apple-sm": "var(--shadow-sm)",
        "apple-md": "var(--shadow-md)",
        "apple-lg": "var(--shadow-lg)",
      },
    },
  },
  plugins: [],
};
export default config;
