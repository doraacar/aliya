/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'rose-gold': {
          50: '#fdf8f6',
          100: '#f8ede8',
          200: '#f0d9cf',
          300: '#e5bead',
          400: '#d89b85',
          500: '#cc7d66',
          600: '#b8604a',
          700: '#9a4f3e',
          800: '#7f4336',
          900: '#6a3a2f',
        },
        'cream': {
          50: '#fefdfb',
          100: '#fdfbf7',
          200: '#fbf6ef',
          300: '#f7efe3',
          400: '#f1e5d5',
          500: '#e8d5bf',
          600: '#d9bda0',
          700: '#c69f7c',
          800: '#a8825f',
          900: '#8c6a4d',
        },
        'charcoal': {
          50: '#f6f6f6',
          100: '#e7e7e7',
          200: '#d1d1d1',
          300: '#b0b0b0',
          400: '#888888',
          500: '#6d6d6d',
          600: '#5d5d5d',
          700: '#4f4f4f',
          800: '#454545',
          900: '#3d3d3d',
          950: '#262626',
        },
      },
      fontFamily: {
        'playfair': ['"Playfair Display"', 'serif'],
        'inter': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
