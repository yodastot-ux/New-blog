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
        background: "#020617",
        foreground: "#f8fafc",
        surface: "rgba(255, 255, 255, 0.05)",
        primary: {
          DEFAULT: "#0EA5E9",
          foreground: "#ffffff",
        },
        accent: {
          DEFAULT: "#A855F7",
          foreground: "#ffffff",
        },
        muted: {
          DEFAULT: "#1e293b",
          foreground: "#94a3b8",
        },
        border: "rgba(255, 255, 255, 0.1)",
      },
      fontFamily: {
        inter: ["var(--font-inter)", "sans-serif"],
        playfair: ["var(--font-playfair)", "serif"],
      },
      animation: {
        "float-up": "float-up 0.8s ease-out forwards",
        "fade-in": "fade-in 0.5s ease-out forwards",
        "pulse-glow": "pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "neon-flicker": "neon-flicker 1.5s infinite alternate",
      },
      keyframes: {
        "float-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "1", filter: "drop-shadow(0 0 10px rgba(14, 165, 233, 0.5))" },
          "50%": { opacity: "0.5", filter: "drop-shadow(0 0 20px rgba(14, 165, 233, 0.8))" },
        },
        "neon-flicker": {
          "0%, 19%, 21%, 23%, 25%, 54%, 56%, 100%": { textShadow: "0 0 5px #fff, 0 0 10px #fff, 0 0 20px #0EA5E9, 0 0 40px #0EA5E9, 0 0 80px #0EA5E9, 0 0 90px #0EA5E9, 0 0 100px #0EA5E9, 0 0 150px #0EA5E9" },
          "20%, 24%, 55%": { textShadow: "none" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
