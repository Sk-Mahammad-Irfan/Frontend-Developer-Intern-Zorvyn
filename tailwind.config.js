/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        serif: ['"DM Serif Display"', "serif"],
        sans: ['"DM Sans"', "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      colors: {
        navy: {
          950: "#060b18",
          900: "#0a1628",
          800: "#0f2040",
          700: "#162d58",
        },
        gold: "#f5c842",
      },
      animation: {
        "fade-up": "fadeUp 0.5s ease both",
        "fade-in": "fadeIn 0.4s ease both",
        "draw-line": "drawLine 1.5s ease both",
        "bar-fill": "barFill 1.2s cubic-bezier(0.4,0,0.2,1) both",
        "count-up": "fadeUp 0.6s ease both",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(14px)" },
          "100%": { opacity: 1, transform: "none" },
        },
        fadeIn: { "0%": { opacity: 0 }, "100%": { opacity: 1 } },
        drawLine: {
          "0%": { strokeDashoffset: 600 },
          "100%": { strokeDashoffset: 0 },
        },
        barFill: { "0%": { width: "0%" }, "100%": { width: "var(--bar-w)" } },
      },
    },
  },
  plugins: [],
};
