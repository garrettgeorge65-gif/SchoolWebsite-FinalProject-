/** @type {import('tailwindcss').Config} */
export default {
  content: ['./*.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1c2421',
        paper: '#f7f4ec',
        forest: { DEFAULT: '#1b3470', dark: '#0f1f4a', light: '#e6ebf5' },
        gold: { DEFAULT: '#b3122c', light: '#fbe5e8' },
      },
      fontFamily: {
        display: ['"Source Serif 4"', 'Georgia', 'serif'],
        sans: ['Jost', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
