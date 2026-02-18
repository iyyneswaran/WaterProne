/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'brand-dark': '#0f172a',
        'brand-panel': '#1e293b',
        'brand-primary': '#0ea5e9',
        'risk-low': '#22c55e',
        'risk-med': '#eab308',
        'risk-high': '#ef4444',
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans Tamil', 'sans-serif'],
      },
    },
  },
  plugins: [],
}