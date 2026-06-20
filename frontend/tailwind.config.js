/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Outfit", "Inter", "sans-serif"],
      },
      colors: {
        brand: {
          50:  "#eefcff",
          100: "#d5f6ff",
          200: "#aeecff",
          300: "#74dfff",
          400: "#32cbff",
          500: "#06b1ed",
          600: "#008bc9",
          700: "#0570a3",
          800: "#0b5b85",
          900: "#0f4c6f",
        },
      },
      backgroundImage: {
        "hero-gradient":
          "radial-gradient(ellipse at top, rgba(6,177,237,0.18), transparent 60%), radial-gradient(ellipse at bottom right, rgba(168,85,247,0.18), transparent 55%)",
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(0,0,0,0.18)",
        glow: "0 0 32px rgba(6,177,237,0.45)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
      },
      keyframes: {
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-12px)" } },
        shimmer: { "100%": { backgroundPosition: "200% 0" } },
      },
    },
  },
  plugins: [],
};
