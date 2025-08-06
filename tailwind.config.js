/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Accent Colors
        'accent-pink': 'var(--accent-pink)',
        'accent-red': 'var(--accent-red)',
        'accent-blue': 'var(--accent-blue)',
        'accent-yellow': 'var(--accent-yellow)',
        'accent-green': 'var(--accent-green)',
        'accent-orange': 'var(--accent-orange)',
        
        // Base Colors
        'base': {
          100: 'var(--base-100)',
          200: 'var(--base-200)',
          300: 'var(--base-300)',
          400: 'var(--base-400)',
          500: 'var(--base-500)',
          600: 'var(--base-600)',
        },
        
        // White
        'white-color': 'var(--white-color)',
      },
      fontFamily: {
        'jp': 'var(--font-jp)',
        'kr': 'var(--font-kr)',
      },
      fontSize: {
        '10': 'var(--font-size-10)',
        '11': 'var(--font-size-11)',
        '12': 'var(--font-size-12)',
        '13': 'var(--font-size-13)',
        '14': 'var(--font-size-14)',
        '15': 'var(--font-size-15)',
        '16': 'var(--font-size-16)',
        '18': 'var(--font-size-18)',
        '20': 'var(--font-size-20)',
        '24': 'var(--font-size-24)',
        '48': 'var(--font-size-48)',
        '76': 'var(--font-size-76)',
        '82': 'var(--font-size-82)',
      },
      fontWeight: {
        'regular': 'var(--font-regular)',
        'bold': 'var(--font-bold)',
        'extrabold': 'var(--font-extrabold)',
      },
    },
  },
  plugins: [],
}