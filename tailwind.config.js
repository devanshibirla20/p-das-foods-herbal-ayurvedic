/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        night: '#07090a',
        gold: '#d9b26a',
        emerald: '#2ee6a8',
        panel: '#101516',
      },
      fontFamily: {
        sans: ['Sora', 'Mukta', 'sans-serif'],
        display: ['Cormorant Garamond', 'serif'],
      },
    },
  },
  plugins: [],
}
