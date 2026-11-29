/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        coy: {
          pink: '#FF4B6E',
          'pink-light': '#FF6B8A',
          'pink-dark': '#E03E5C',
          gray: '#1A1A2E',
          'gray-light': '#2D2D44',
          'gray-lighter': '#3D3D5C',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}