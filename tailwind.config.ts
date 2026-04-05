import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f5f5f5',
          100: '#ebebeb',
          200: '#d6d6d6',
          300: '#a8a8a8',
          400: '#797979',
          500: '#4a4a4a',
          600: '#2d2d2d',
          700: '#1a1a1a',
          800: '#0d0d0d',
          900: '#000000',
        },
        secondary: {
          50: '#fdf8f3',
          100: '#faf2e6',
          200: '#f5e5cc',
          300: '#e8d5c4',
          400: '#d9c5af',
          500: '#c4a474',
          600: '#a08857',
          700: '#7d6d45',
          800: '#5a4d33',
          900: '#3d3220',
        },
        accent: {
          light: '#e8e0d5',
          neutral: '#f8f6f3',
          dark: '#2d2d2d',
        },
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'serif'],
        body: ['var(--font-lato)', 'sans-serif'],
        accent: ['var(--font-cormorant)', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'scale-in': 'scaleIn 0.4s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      boxShadow: {
        professional: '0 8px 32px rgba(0, 0, 0, 0.08)',
        'professional-lg': '0 12px 48px rgba(0, 0, 0, 0.12)',
      },
    },
  },
  plugins: [],
}
export default config
