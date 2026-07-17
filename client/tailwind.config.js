/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        sans: ["'Inter'", "sans-serif"],
      },
      colors: {
        ink: "#171522",
        indigo: {
          950: "#1b1832",
          900: "#211d3d",
          800: "#2c2652",
        },
        amber: {
          400: "#f5a524",
          500: "#e8940f",
        },
      },
    },
  },
  plugins: [],
};
