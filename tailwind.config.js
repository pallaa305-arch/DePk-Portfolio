/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Manrope", "system-ui", "-apple-system", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        lena: {
          bg: "#F5F4F0",
          stone: "#EAE9E4",
          sand: "#E3DDD3",
          ink: "#1F1F1F",
          muted: "#6E6D68",
          border: "#D8D6CF",
          cobalt: "#2D4BFF",
          cobaltDark: "#1E38D8",
          dark: "#1F1F1F",
          darkCard: "#282828",
          emerald: "#10B981",
        },
      },
      borderRadius: {
        tag: "6px",
        control: "8px",
        card: "14px",
        panel: "18px",
      },
      transitionTimingFunction: {
        swiss: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        heroLineReveal: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "hero-line": "heroLineReveal 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards",
      },
    },
  },
  plugins: [],
};
