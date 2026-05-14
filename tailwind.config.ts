import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./sections/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        forest: "#0F2E22",
        sand: "#D8C3A5",
        ivory: "#F5F1EA",
        sunset: "#C97C3C"
      },
      boxShadow: {
        glass: "0 10px 35px rgba(15, 46, 34, 0.15)",
        cta: "0 12px 30px rgba(201, 124, 60, 0.3)"
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"]
      },
      backdropBlur: {
        xs: "2px"
      }
    }
  },
  plugins: []
};

export default config;
