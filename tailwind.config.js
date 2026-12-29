/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#080B14',
        navyLight: '#101525',
        purpleAccent: '#8B5CF6',
        blueAccent: '#38BDF8',
        textWhite: '#F8FAFC',
        textMuted: '#94A3B8',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        glowPurple: '0 0 40px -10px rgba(139, 92, 246, 0.35)',
        glowBlue: '0 0 40px -10px rgba(56, 189, 248, 0.35)',
        card: '0 20px 50px -20px rgba(0, 0, 0, 0.65)',
      },
    },
  },
  plugins: [],
};
