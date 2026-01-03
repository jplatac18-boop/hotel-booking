// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        app: {
          bg: '#FEFAE0',
          surface: '#FAEDCD',
          border: '#E9EDC9',
          accent: '#D4A373',
          accentSoft: '#CCD5AE',
          muted: '#7A7A6C',
          danger: '#f97373',
        },
      },
      borderRadius: {
        lg: '0.75rem',
        xl: '1rem',
      },
      boxShadow: {
        soft: '0 18px 40px rgba(0,0,0,0.18)',
      },
    },
  },
  plugins: [],
}
