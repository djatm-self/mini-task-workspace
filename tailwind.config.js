/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Nunito Sans"', 'ui-sans-serif', 'sans-serif'],
      },
      boxShadow: {
        card: '0 24px 80px rgba(16, 24, 40, 0.12)',
      },
      animation: {
        'soft-rise': 'softRise 520ms ease both',
      },
      keyframes: {
        softRise: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
