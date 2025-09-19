/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f8ff',
          100: '#e9f0ff',
          200: '#cddcff',
          300: '#a9c0ff',
          400: '#7a98ff',
          500: '#4f6dff',
          600: '#3a53e6',
          700: '#2e42b3',
          800: '#263890',
          900: '#223176'
        }
      },
      boxShadow: {
        soft: '0 10px 25px -10px rgba(0,0,0,0.25)'
      },
      borderRadius: {
        xl: '14px',
        '2xl': '18px'
      }
    }
  },
  plugins: [],
}
