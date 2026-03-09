/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: '#D7B538',
        'gold-light': '#F2D879',
        'gold-dark': '#B89320',
        champagne: '#F7E7CE',
        sandalwood: '#F4E8D6',
        charcoal: '#2E211A',
        'charcoal-light': '#5A453A',
        cream: '#FFFDF5',
        ivory: '#FCF8F2',
        'hero-dark': '#1A0B0C',
        // City template - Stone palette
        stone: {
          50: '#F9F8F6',
          100: '#F3F1EE',
          200: '#E5E2DE',
          300: '#D1CDC7',
          400: '#B5B0A8',
          500: '#9C968C',
          600: '#8B8479',
          700: '#736D63',
          800: '#5E5850',
          900: '#2D2A26',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        elegant: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Lato"', 'sans-serif'],
        script: ['"Great Vibes"', 'cursive'],
        // City template fonts
        'city-serif': ['"Playfair Display"', 'serif'],
        'city-sans': ['"Montserrat"', 'sans-serif'],
      },
      letterSpacing: {
        ultra: '0.25em',
        extreme: '0.45em',
      },
    },
  },
  plugins: [],
}
