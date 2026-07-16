/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      colors: {
        parchment: '#EFECE4',
        ink: '#22262E',
        ledger: '#FFFFFF',
        rule: '#DAD5C8',
        signal: {
          DEFAULT: '#2F5D8A',
          dark: '#234868',
        },
        clay: {
          DEFAULT: '#B85C3E',
          dark: '#96482F',
        },
        muted: '#6B6A63',
      },
      fontFamily: {
        display: ['"Fraunces"', 'ui-serif', 'Georgia', 'serif'],
        body: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
