import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          950: "#0D1F17",
          900: "#122518",
          800: "#1B3829",
          700: "#254D39",
          600: "#2E6247",
        },
        amber: {
          300: "#E8B070",
          400: "#D98940",
          500: "#C97832",
          600: "#A86228",
        },
        parchment: {
          50:  "#FDFAF5",
          100: "#FBF8F2",
          200: "#F7F2E8",
          300: "#EDE8DA",
          400: "#E0D8C8",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};

export default config;
