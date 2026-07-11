import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Light mode colors
        char: {
          DEFAULT: '#12100D',
          50: '#F5F5F3',
          100: '#E8E6E0',
          200: '#D1CCC3',
          300: '#BAB5AA',
          400: '#A39D91',
          500: '#8C8680',
          600: '#75706A',
          700: '#5E5955',
          800: '#47423D',
          900: '#12100D',
        },
        cream: {
          DEFAULT: '#F6F2E9',
          50: '#FFFEF9',
          100: '#F6F2E9',
          200: '#EFE9DD',
        },
        // Antakya brand tokens — derived from the logo's olive/forest green
        ember: {
          950: '#0A0F0C', // near-black warm-green background (dark mode)
          900: '#0F1712',
          800: '#16211A',
          700: '#1E2D23',
        },
        antakya: {
          50: '#EFF5EE',
          100: '#DCEAD9',
          200: '#B8D4B0',
          300: '#9DBE96',
          400: '#7AA77C',
          500: '#4C7A57', // primary logo green
          600: '#3A6146',
          700: '#2C4B36', // deep green
          800: '#1E382B',
          900: '#152A1C',
        },
        crust: {
          50: '#FFFBF5',
          100: '#FEF6ED',
          200: '#F4E9D8',
          300: '#E8D3AC',
          400: '#D9AE6E', // baked-crust gold
          500: '#C6923F', // amber accent (cheese/crust)
          600: '#A5762E',
        },
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'serif'],
        body: ['var(--font-manrope)', 'sans-serif'],
      },
      backgroundImage: {
        'noise': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        'glow-green': '0 0 40px -8px rgba(76, 122, 87, 0.55)',
        'glow-gold': '0 0 40px -8px rgba(198, 146, 63, 0.5)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-18px) rotate(3deg)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 8s ease-in-out infinite',
        'spin-slow': 'spin-slow 40s linear infinite',
        'gradient-shift': 'gradient-shift 12s ease infinite',
        shimmer: 'shimmer 3s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
