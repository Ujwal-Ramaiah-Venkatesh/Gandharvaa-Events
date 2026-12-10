/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#15424D',
          dark: '#0F323B',
          deep: '#0B2229',
          tint: '#E6F0F1',
        },
        canvas: {
          DEFAULT: '#F7FAF9',
          warm: '#EDF3F1',
        },
        ink: '#121E21',
        muted: '#53666B',
        accent: {
          DEFAULT: '#CCA259',
          light: '#E7C88B',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'editorial': '0 18px 42px -16px rgba(11, 34, 41, 0.15)',
        'gold-glow': '0 10px 30px -8px rgba(204, 162, 89, 0.38)',
      },
    },
  },
  plugins: [],
}
