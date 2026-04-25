/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      colors: {
        accent: {
          DEFAULT: '#FF4D2E',
          dark: '#E63E1F'
        },
        ink: {
          DEFAULT: '#0A0A0A',
          light: '#1A1A1A'
        }
      }
    }
  },
  plugins: [require('@tailwindcss/typography')]
}