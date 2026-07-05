import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["selector", '[data-theme="dark"]'],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        "surface-2": "var(--surface-2)",
        "surface-3": "var(--surface-3)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        subtle: "var(--subtle)",
        border: "var(--border)",
        "border-strong": "var(--border-strong)",
        accent: {
          DEFAULT: "var(--accent)",
          light: "var(--accent-light)",
          tint: "var(--accent-tint)",
          deep: "var(--accent-deep)",
        },
        inkblue: {
          DEFAULT: "var(--ink-blue)",
          light: "var(--ink-blue-light)",
          tint: "var(--ink-blue-tint)",
        },
        success: { DEFAULT: "var(--success)", tint: "var(--success-tint)" },
        warn: { DEFAULT: "var(--warn)", tint: "var(--warn-tint)" },
        danger: { DEFAULT: "var(--danger)", tint: "var(--danger-tint)" },
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      fontSize: {
        xs: "var(--text-xs)",
        sm: "var(--text-sm)",
        base: "var(--text-base)",
        lg: "var(--text-lg)",
        xl: "var(--text-xl)",
        "2xl": "var(--text-2xl)",
        hero: "var(--text-hero)",
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        xl: "var(--radius-xl)",
        pill: "var(--radius-pill)",
      },
      boxShadow: {
        "elevate-1": "var(--elevate-1)",
        "elevate-2": "var(--elevate-2)",
        "elevate-3": "var(--elevate-3)",
        "elevate-accent": "var(--elevate-accent)",
        "elevate-inkblue": "var(--elevate-inkblue)",
      },
      spacing: {
        section: "var(--section-gap)",
      },
      transitionTimingFunction: {
        standard: "var(--ease-standard)",
        spring: "var(--ease-spring)",
      },
      transitionDuration: {
        fast: "200ms",
        base: "400ms",
        slow: "700ms",
      },
    },
  },
  plugins: [],
};
export default config;
