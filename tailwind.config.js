/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        nova: {
          purple: '#6D28D9',
          deep: '#4C1D95',
          light: '#A78BFA',
          gold: '#F59E0B',
          midnight: '#111827',
          cloud: '#F9FAFB',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(76, 29, 149, 0.28)',
        'glow-purple': '0 0 25px rgba(109, 40, 217, 0.38)',
        'glow-gold': '0 0 25px rgba(245, 158, 11, 0.35)',
        'card': '0 4px 20px -2px rgba(17, 24, 39, 0.06), 0 2px 6px -1px rgba(17, 24, 39, 0.03)',
      },
    },
  },
  plugins: [],
}
