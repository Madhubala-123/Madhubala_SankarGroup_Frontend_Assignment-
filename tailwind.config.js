/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Space Grotesk', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        ivory: '#F8F7F2',
        forest: {
          DEFAULT: '#12372A',
          deep: '#0C261D',
          muted: '#1A4B3A',
        },
        limeaccent: '#D4F478',
        sage: {
          DEFAULT: '#E6EDE5',
          dark: '#D4E0D3',
        },
        charcoal: '#18231D',
      },
    },
  },
  plugins: [],
};
