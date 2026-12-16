import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx,mdx}",
    "./lib/**/*.{ts,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0E0D0B",
        "bg-2": "#14120D",
        surface: "#19150F",
        "surface-2": "#221D15",
        text: "#F3EEE4",
        dim: "#A89F8E",
        faint: "#6E665A",
        amber: "#E8B44A",
        "amber-soft": "#F1C977",
        clay: "#CC6B3E",
        sage: "#9DB07E",
        line: "rgba(242,237,227,0.10)",
        "line-strong": "rgba(242,237,227,0.22)",
      },
      fontFamily: {
        fraunces: ["var(--font-fraunces)", "ui-serif", "Georgia", "serif"],
        hanken: [
          "var(--font-hanken)",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        mono: [
          "var(--font-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "monospace",
        ],
      },
    },
  },
};

export default config;
