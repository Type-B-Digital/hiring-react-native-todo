/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        black: "#111111",
        aqua: "#51ACB4",
      },
      fontFamily: {
        "neue-bold": ["TT-Firs-Neue-Trial-Bold", "sans-serif"],
        dmsans: ["DMSans-Regular", "sans-serif"],
      },
    },
  },
  plugins: [],
};
