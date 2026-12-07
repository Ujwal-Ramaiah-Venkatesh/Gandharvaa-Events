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
          DEFAULT: '#182B49',
          dark: '#101E35',
          deep: '#0B1526',
          tint: '#EBF0F8',
        },
        canvas: {
          DEFAULT: '#F7F9FC',
          warm: '#EDF1F8',
        },
        ink: '#111622',
        muted: '#556075',
        accent: {
          DEFAULT: '#D4895A',
          light: '#F0B995',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'editorial': '0 18px 42px -16px rgba(11, 21, 38, 0.16)',
        'gold-glow': '0 10px 30px -8px rgba(212, 137, 90, 0.42)',
      },
    },
  },
  plugins: [],
}
