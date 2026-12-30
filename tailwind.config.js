
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        estate: {
          primary: "#14532D",
          secondary: "#16A34A",
          light: "#F0FDF4",
          dark: "#102B24"
        }
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"]
      },
      borderRadius: {
        estate: "18px"
      }
    },
  },
  plugins: [],
}
