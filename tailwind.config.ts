import type { Config } from 'tailwindcss';

// Navy and clinical blue reflect the Lake City team's scrubs. The mark keeps its own colors.
const config: Config = {
  content: [
    './app/**/*.{ts,tsx,mdx}',
    './components/**/*.{ts,tsx}',
    './content/**/*.{mdx,md}',
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.25rem',
        sm: '2rem',
        lg: '2.5rem',
      },
      screens: {
        '2xl': '1240px',
      },
    },
    extend: {
      colors: {
        brand: {
          // Legacy token names are shared by all existing service and article pages.
          green: '#164875',
          'green-dark': '#123B64',
          'green-light': '#B2D8FA',
          'green-pale': '#EBF4FA',
          leaf: '#A7D5F5',
          ink: '#112C45',
          'ink-soft': '#1A3956',
          slate: '#243B51',
          cream: '#F4F8FB',
          sand: '#E9F1F7',
          gold: '#9E6215',
        },
        slate: {
          50: '#F8FAFC',
          100: '#EEF3F7',
          200: '#DAE4ED',
          300: '#C6D3DF',
          400: '#A7B9CA',
          500: '#556B7E',
          600: '#455767',
          700: '#304355',
          800: '#243443',
          900: '#1C2934',
          950: '#101B27',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgba(16, 22, 20, 0.04), 0 8px 24px -12px rgba(16, 22, 20, 0.12)',
        lift: '0 2px 4px rgba(16, 22, 20, 0.05), 0 16px 40px -16px rgba(16, 22, 20, 0.18)',
      },
      borderRadius: {
        // Restrained geometry. Pill-shaped everything is a template tell.
        DEFAULT: '0.25rem',
        md: '0.3125rem',
        lg: '0.375rem',
        xl: '0.5rem',
        '2xl': '0.625rem',
        '3xl': '0.875rem',
      },
      fontFamily: {
        // Headlines. Newsreader, an editorial serif with real warmth.
        display: ['var(--font-newsreader)', 'Georgia', 'serif'],
        serif: ['var(--font-newsreader)', 'Georgia', 'serif'],
        // Body. Karla, a grotesque with enough character to feel drawn.
        sans: ['var(--font-karla)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        label: '0.14em',
      },
      maxWidth: {
        measure: '68ch',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out both',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
