/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        panel: "0 18px 45px rgba(20, 28, 45, 0.14)",
      },
      fontFamily: {
        display: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      keyframes: {
        smoke: {
          "0%": { opacity: "0.15", transform: "translateY(0) scale(0.8)" },
          "50%": { opacity: "0.9", transform: "translateY(-14px) scale(1)" },
          "100%": { opacity: "0", transform: "translateY(-34px) scale(1.25)" }
        },
        glow: {
          "0%, 100%": { boxShadow: "0 0 0 rgba(34, 197, 94, 0)" },
          "50%": { boxShadow: "0 0 24px rgba(34, 197, 94, 0.55)" }
        }
      },
      animation: {
        smoke: "smoke 1.6s ease-out infinite",
        glow: "glow 1.5s ease-in-out infinite"
      }
    },
  },
  plugins: [],
};
