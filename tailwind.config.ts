import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Manrope", "Nunito Sans", "system-ui", "sans-serif"],
        sans: ["Nunito Sans", "Inter", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          ink: "rgb(var(--color-ink) / <alpha-value>)",
          brown: "rgb(var(--color-teal) / <alpha-value>)",
          blue: "rgb(var(--color-blue) / <alpha-value>)",
          teal: "rgb(var(--color-teal) / <alpha-value>)",
          yellow: "rgb(var(--color-yellow) / <alpha-value>)",
          orange: "rgb(var(--color-orange) / <alpha-value>)",
          sky: "rgb(var(--color-sky) / <alpha-value>)",
          sand: "rgb(var(--color-mint) / <alpha-value>)",
          cloud: "rgb(var(--color-cloud) / <alpha-value>)",
          coral: "rgb(var(--color-coral) / <alpha-value>)",
        },
      },
      boxShadow: {
        soft: "0 22px 70px rgb(15 23 42 / 0.13)",
        lift: "0 16px 36px rgb(37 99 235 / 0.16)",
      },
    },
  },
  plugins: [],
} satisfies Config;
