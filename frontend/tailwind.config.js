/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50:  '#f0f4fa',
          100: '#dce5f2',
          200: '#b9cbe5',
          300: '#8aa7d1',
          400: '#5b7fb8',
          500: '#3d609c',
          600: '#2e4b80',
          700: '#263d68',
          800: '#1a2b4a',
          900: '#111d36',
          950: '#0a1223',
        },
        gold: {
          50:  '#fdf9ed',
          100: '#faf0cf',
          200: '#f4df9e',
          300: '#ecc863',
          400: '#e5b235',
          500: '#d99a1b',
          600: '#bf7615',
          700: '#9a5416',
          800: '#7f4218',
          900: '#6c3719',
          950: '#3e1b09',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'Cambria', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
