import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0A0B14",
        surface: "#12131F",
        surfaceHover: "#1A1C2B",
        border: "#242637",
        primary: {
          DEFAULT: "#7C5CFC",
          50: "#F3F0FF",
          100: "#E5DEFF",
          300: "#B8A4FF",
          500: "#7C5CFC",
          600: "#6440F0",
          700: "#4F2FD1",
        },
        accent: {
          DEFAULT: "#3B82F6",
          500: "#3B82F6",
          600: "#2563EB",
        },
        muted: "#8B8DA3",
      },
      backgroundImage: {
        "gradient-primary": "linear-gradient(135deg, #7C5CFC 0%, #3B82F6 100%)",
        "gradient-radial": "radial-gradient(ellipse at top, #1A1C2B, #0A0B14)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-cal-sans)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },
      boxShadow: {
        glass: "0 8px 32px rgba(0, 0, 0, 0.37)",
        glow: "0 0 40px rgba(124, 92, 252, 0.25)",
      },
      backdropBlur: {
        xs: "2px",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.5s ease-out forwards",
      },
    },
  },
  plugins: [
    require("@tailwindcss/typography"),
    require("@tailwindcss/forms"),
  ],
};

export default config;
