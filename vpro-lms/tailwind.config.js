/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fff6ed', 100: '#ffead5', 200: '#fed2aa', 300: '#fdb274', 400: '#fb893c',
          500: '#f97316', 600: '#ea6a0a', 700: '#c25209', 800: '#9a410f', 900: '#7c3710',
        },
        ink: {
          50: '#f7f7f8', 100: '#efeff1', 200: '#dcdce0', 300: '#b8b9c0', 400: '#8b8d97',
          500: '#62646f', 600: '#484a54', 700: '#383840', 800: '#2a2a30', 900: '#1c1c21',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(28,28,33,.04), 0 1px 3px rgba(28,28,33,.06)',
        lift: '0 8px 24px -8px rgba(28,28,33,.16)',
      },
    },
  },
  plugins: [],
};
