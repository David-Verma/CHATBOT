/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        nexa: {
          50: '#F5F3EE',
          100: '#ECEAE4',
          200: '#D8D5CD',
          300: '#A7A59D',
          400: '#6F6D66',
          500: '#55544F',
          600: '#3A3933',
          700: '#292925',
          800: '#1D1D1A',
          900: '#111110',
          950: '#0B0B0A',
        },
        dark: {
          bg: '#0B0B0A',
          surface: '#171715',
          elevated: '#1D1D1A',
          border: '#292925',
          hover: '#3A3933',
        },
        indigo: {
          50: '#F7FCE8',
          100: '#EEFBBA',
          200: '#E2F78A',
          300: '#D6FF3F',
          400: '#C5F028',
          500: '#D6FF3F',
          600: '#A9CC25',
          700: '#86A31B',
          800: '#647A13',
          900: '#43520A',
          950: '#232B04',
        },
        accent: {
          lime: '#D6FF3F',
          darkLime: '#A9CC25',
          cyan: '#D6FF3F',
          indigo: '#D6FF3F',
          purple: '#C084FC',
          emerald: '#10B981',
          amber: '#F59E0B',
          rose: '#F43F5E',
        }
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        heading: ['Space Grotesk', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'glow-cyan': '0 0 35px -5px rgba(214, 255, 63, 0.25)',
        'glow-indigo': '0 0 35px -5px rgba(214, 255, 63, 0.3)',
        'glow-sm': '0 0 15px -3px rgba(214, 255, 63, 0.3)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'subtle': 'var(--shadow-subtle)',
        'hover': 'var(--shadow-hover)',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.04)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
        'float': 'floatSlow 6s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s infinite',
      }
    },
  },
  plugins: [],
}
