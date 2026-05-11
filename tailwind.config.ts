import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        pitch: {
          50: "#eef7db",
          100: "#d7efb4",
          200: "#bbdd82",
          300: "#95c85c",
          400: "#6ea63a",
          500: "#4d7a25",
          600: "#36591a",
          700: "#243d12",
          800: "#15250a",
          900: "#0b1405"
        },
        stadium: {
          900: "#091320",
          800: "#102033",
          700: "#18324a"
        },
        accent: {
          gold: "#f8b400",
          orange: "#f97316",
          teal: "#22d3ee"
        }
      },
      fontFamily: {
        display: ["Teko", "sans-serif"],
        body: ["Manrope", "sans-serif"]
      },
      boxShadow: {
        stadium: "0 20px 45px rgba(6, 26, 39, 0.35)"
      },
      backgroundImage: {
        "stadium-glow": "radial-gradient(circle at top, rgba(34, 211, 238, 0.18), transparent 40%), linear-gradient(135deg, rgba(248, 180, 0, 0.12), transparent 45%)"
      }
    },
  },
  plugins: [],
};

export default config;

