/** @type {import('tailwindcss').Config} */
const cssVar = (name) => `rgb(var(--${name}-rgb) / <alpha-value>)`;

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: cssVar('background'),
        surface: {
          DEFAULT: cssVar('surface'),
          secondary: cssVar('surface-2'),
          hover: cssVar('surface-2'),
          border: cssVar('border'),
          card: cssVar('surface'),
        },
        primary: {
          DEFAULT: cssVar('primary'),
          hover: cssVar('primary-hover'),
        },
        primaryHover: cssVar('primary-hover'),
        secondary: cssVar('secondary'),
        success: cssVar('success'),
        warning: cssVar('warning'),
        error: cssVar('error'),
        info: cssVar('info'),
        code: {
          DEFAULT: cssVar('code'),
          border: cssVar('code-border'),
        },
        slate: {
          50: '#FFFDF8',
          100: '#292722',
          200: '#292722',
          300: '#625D55',
          400: '#625D55',
          500: '#8A847B',
          600: '#8A847B',
          700: '#E4DED2',
          800: '#D8D1C5',
          850: '#EEE9DF',
          900: '#FFFDF8',
          950: '#F7F4EE',
        },
        brand: {
          50: '#FFFDF8',
          100: '#EEE9DF',
          400: cssVar('primary'),
          500: cssVar('primary'),
          600: cssVar('primary-hover'),
          700: cssVar('primary-hover'),
          accent: cssVar('secondary'),
          positive: cssVar('success'),
        },
        neutral: {
          paper: '#F7F4EE',
          card: '#FFFDF8',
          inset: '#EEE9DF',
          line: '#D8D1C5',
          ink: '#292722',
          copy: '#625D55',
          quiet: '#8A847B',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 3s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-2px)' },
        },
        glow: {
          '0%': { opacity: '0.85', filter: 'none' },
          '100%': { opacity: '1', filter: 'none' },
        },
      },
    },
  },
  plugins: [],
};
