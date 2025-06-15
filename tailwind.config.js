/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],      // Inter is now the default
        poppins: ['Poppins', 'sans-serif'], // Use this for specific components
      },
    },
  },
  plugins: [],
}