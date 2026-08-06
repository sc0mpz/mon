/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#F6F7F2',
        skyAqua: '#D2F1F4',
        pistachioMatcha: '#E2F1D8',
        butterYellow: '#FDF0A6',
        creamWhite: '#F4F5F0',
        slate: {
          850: '#111c30',
          900: '#0f172a',
          950: '#090d16',
        },
        medical: {
          teal: '#0d9488',
          emerald: '#10b981',
          rose: '#f43f5e',
          amber: '#f59e0b',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

