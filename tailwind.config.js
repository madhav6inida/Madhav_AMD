/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: '#1b110b',
          dim: '#1b110b',
          bright: '#43372f',
          low: '#241913',
          container: '#281d17',
          high: '#332821',
          highest: '#3e322b',
          variant: '#3e322b',
        },
        'on-surface': {
          DEFAULT: '#f3dfd4',
          variant: '#ddc1b1',
        },
        primary: {
          DEFAULT: '#ffb787',
          container: '#ff8c32',
        },
        'on-primary': '#512400',
        secondary: {
          DEFAULT: '#4de082',
          container: '#00b55d',
        },
        'on-secondary': '#003919',
        outline: {
          DEFAULT: '#a48c7d',
          variant: '#564337',
        },
        cream: '#f5efe6',
        error: '#ffb4ab',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'app-sm': '0.25rem',
        'app-md': '0.75rem',
        'app-lg': '1rem',
        'app-xl': '1.5rem',
        'app-full': '9999px',
      },
      maxWidth: {
        container: '1200px',
      },
      boxShadow: {
        card: '0 4px 32px 0 rgba(0,0,0,0.45)',
        glow: '0 0 20px rgba(255,140,50,0.4)',
        'glow-green': '0 0 20px rgba(77,224,130,0.3)',
      },
      backdropBlur: {
        nav: '20px',
      },
    },
  },
  plugins: [],
}
