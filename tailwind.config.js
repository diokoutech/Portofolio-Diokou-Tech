/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Couleurs extraites du design Figma
        primary: {
          black: '#0b0b0b',
          dark: '#1a1a1a',
          darker: '#1d1d1d',
        },
        gray: {
          light: '#d7d7d7',
          medium: '#c4c4c4',
          text: '#909090',
          input: '#8b8b8b',
          filter: '#7c7c7c',
        },
        white: {
          DEFAULT: '#ffffff',
          off: '#fffbfb',
        },
      },
      fontFamily: {
        montserrat: ['Montserrat', 'sans-serif'],
        raleway: ['Raleway', 'sans-serif'],
        'open-sans': ['Open Sans', 'sans-serif'],
        nunito: ['Nunito', 'sans-serif'],
        varela: ['Varela', 'sans-serif'],
        roboto: ['Roboto', 'sans-serif'],
      },
      letterSpacing: {
        'section': '10.6614px',
        'skills': '5.5614px',
        'portfolio': '13.0614px',
        'button': '2.7807px',
      },
    },
  },
  plugins: [],
}

