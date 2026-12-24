/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#3F4E3A",
        cream: "#F6F3EA",
        haze: "#FAF8F2",
        gold: "#C1703F",
      },
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
        sans: ["Inter", "Helvetica", "sans-serif"],
        script: ["Petit Formal Script", "cursive"],
      },
      letterSpacing: {
        logo: "0.25em",
      },
    },
  },
  plugins: [],
};