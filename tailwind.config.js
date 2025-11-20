/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          black: "#050505",
          dark: "#0A0A0F",
          slate: "#1A1A24",
          blue: "#00F0FF",
          primary: "#0070F3",
        },
        neon: {
          green: "#00FF94",
          blue: "#00F0FF",
          purple: "#BC13FE",
        },
        saudi: {
          gold: "#C6A664",
          green: "#155724",
        }
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
