/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        blush: '#FFF0F5',
        softpink: '#F8BBD0',
        roseaccent: '#D6336C',
        lavender: '#E5D4F5',
        plum: '#3D1F35',
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 10px 36px -10px rgba(214, 51, 108, 0.14), 0 2px 10px rgba(61, 31, 53, 0.05)',
        glassHover: '0 18px 42px -12px rgba(214, 51, 108, 0.24), 0 4px 16px rgba(61, 31, 53, 0.07)',
      },
    },
  },
  plugins: [],
};
