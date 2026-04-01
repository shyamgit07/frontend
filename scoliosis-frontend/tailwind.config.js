/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'medical-blue': '#2563EB',
        'cyan': '#06B6D4',
        'green': '#10B981',
        'soft-red': '#EF4444', // assuming for pain highlights
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // assuming clean sans-serif
      },
    },
  },
  plugins: [],
}