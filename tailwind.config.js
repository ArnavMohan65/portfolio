/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        page: '#14181c',
        line: '#2b323a',
        ink: '#e5e9ec',
        muted: '#9ca7b1',
        accent: { DEFAULT: '#86bce8', strong: '#a9d1f1' },
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
