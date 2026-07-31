/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'EB Garamond'", 'Georgia', 'serif'],
        serif: ["'Cinzel'", 'Georgia', 'serif'],
        display: ["'Cinzel Decorative'", "'Cinzel'", 'Georgia', 'serif'],
      },
      colors: {
        // Override the entire slate palette with parchment/ancient tones
        slate: {
          50:  '#fdf6e3',
          100: '#f0e2c0',
          200: '#e8d08a',
          300: '#d4b87a',
          400: '#b89040',
          500: '#8a6a30',
          600: '#6a4a18',
          700: '#3a2810',
          800: '#2a1e0a',
          900: '#1a1108',
          950: '#0d0902',
        },
        stars: {
          amber: '#f59e0b',
          dark: '#0d0902',
          gold: '#d4b87a',
        },
      },
    },
  },
  plugins: [],
}
