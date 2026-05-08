/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        purple: {
          deep:    '#3B0764',
          primary: '#6B21A8',
          mid:     '#7C3AED',
          soft:    '#EDE9FE',
        },
        teal: {
          DEFAULT: '#0D9488',
          dark:    '#0F766E',
          light:   '#CCFBF1',
        },
        amber: {
          DEFAULT: '#F59E0B',
          dark:    '#D97706',
          light:   '#FEF3C7',
        },
        emergency: '#DC2626',
        'off-white': '#FAF9FF',
        'text-dark': '#1E1B2E',
        'text-muted': '#6B7280',
      },
      fontFamily: {
        sans: ['Inter', 'System'],
      },
    },
  },
  plugins: [],
};
