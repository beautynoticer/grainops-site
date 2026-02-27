/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        slate: {
          brand: "#475569",
          light: "#94A3B8",
          dark: "#1E293B",
        },
        coral: {
          DEFAULT: "#4A0404",
          light: "#D4B3B3",
        },
        surface: "#FAFAF9",
      },
      fontFamily: {
        serif: ["Fraunces", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
