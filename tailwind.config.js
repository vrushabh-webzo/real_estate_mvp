/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F5F2EA',
        alabaster: '#FFFEFA',
        olive: '#354A3B',
        charcoal: '#202722',
        sage: '#777D75',
        champagne: '#B89B6E',
        'muted-sage': '#899487',
        stone: '#E7E1D6',
        obsidian: '#18211D'
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif']
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)'
      }
    }
  },
  plugins: []
};
