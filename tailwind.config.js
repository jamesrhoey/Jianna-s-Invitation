/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'dusty-rose': '#C98291',
        'blush-pink': '#F4DDE2',
        'soft-pink': '#FBEFF1',
        ivory: '#FFFAF5',
        'champagne-gold': '#D6B477',
        'deep-rose': '#804B59',
      },
      fontFamily: {
        script: ['"Great Vibes"', 'cursive'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Poppins"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        luxury: '0 24px 60px -15px rgba(128, 75, 89, 0.22), 0 8px 24px -8px rgba(201, 130, 145, 0.16)',
        card: '0 18px 45px -12px rgba(128, 75, 89, 0.14), 0 4px 14px -4px rgba(214, 180, 119, 0.14)',
        seal: '0 6px 16px rgba(128, 75, 89, 0.35), inset 0 1px 2px rgba(255, 250, 245, 0.5)',
      },
    },
  },
  plugins: [],
};
