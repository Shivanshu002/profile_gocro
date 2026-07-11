import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Premium Architecture Color Palette
        charcoal: {
          50:  "#f5f4f2",
          100: "#e8e6e1",
          200: "#d2cec5",
          300: "#b5b0a4",
          400: "#958f80",
          500: "#7a7366",
          600: "#635d52",
          700: "#524d44",
          800: "#45403a",
          900: "#3c3933",
          950: "#201e1a",
        },
        ivory: {
          50:  "#fdfcf8",
          100: "#faf8f2",
          200: "#f4f0e4",
          300: "#ece5d0",
          400: "#e0d6b8",
          500: "#d0c49a",
        },
        bronze: {
          300: "#c9a96e",
          400: "#b8923a",
          500: "#a07830",
          600: "#8a6428",
          700: "#6e4e1e",
        },
        stone: {
          850: "#1c1a17",
          950: "#0f0e0c",
        }
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Georgia", "serif"],
        body: ["var(--font-jost)", "sans-serif"],
        mono: ["var(--font-dm-mono)", "monospace"],
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease forwards",
        "fade-in": "fadeIn 1s ease forwards",
        "slide-right": "slideRight 0.6s ease forwards",
        "slow-zoom": "slowZoom 20s ease-in-out infinite alternate",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideRight: {
          "0%": { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slowZoom: {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.08)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
