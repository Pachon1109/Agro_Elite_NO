/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'deep-green': '#0F3D2E',
        'forest-green': '#1F6F54',
        'soft-terracotta': '#C56A3D',
        'natural-cream': '#F5F1E8',
        'earth-beige': '#E6DFD2',
        'light-green-accent': '#6FAF8F',
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'global': '14px',
      },
      boxShadow: {
        'soft': '0 20px 60px rgba(0,0,0,0.08)',
      }
    },
  },
  plugins: [],
}
