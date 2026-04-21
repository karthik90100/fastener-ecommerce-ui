/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#E48B3A",
        brand: "#7A1F1F",
        dark: "#1F1F1F",
        graySoft: "#E5E7EB",
        textGray: "#6B7280"
      },
    },
  },
  plugins: [],
}

