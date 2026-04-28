// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        federo: ['Federo', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        turquoise: '#51A8B1',
        'dark-blue': '#0B254B',
        'dark-gray': '#5E6E89',
        'light-bg': '#F7F8FA',
        'footer-gray': '#787F87',
        'text-white': '#FFFFFF',
        'text-light-gray': '#E1E1E1',
      }
    }
  },
  plugins: [],
}