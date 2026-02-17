import type { Config } from 'tailwindcss';
import plugin from 'tailwindcss/plugin';

const config: Config = {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter Variable', 'sans-serif'],
      },
      colors: {
        brand: {
          dark: '#022c22', // Very dark green background
          green: '#10b981', // Emerald 500
          light: '#ecfdf5', // Emerald 50
          white: '#ffffff',
          dim: 'rgba(255, 255, 255, 0.1)',
        },
        // Keep these for backward compatibility during refactor, mapped to new values
        neon: {
          cyan: '#10b981', // Mapped to Green
          purple: '#ffffff', // Mapped to White
        },
        dark: {
          bg: '#001e1d', // Richer Dark Green/Black
          card: '#012a2a', 
        }
      },
      backgroundImage: {
        'cyber-gradient': 'radial-gradient(circle at center, #022c22 0%, #000000 100%)',
      },
      dropShadow: {
        'neon': '0 0 10px rgba(16, 185, 129, 0.5)', // Green glow
      },
      animation: {
        'spin-slow': 'spin 3s linear infinite',
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in-up': 'fade-in-up 0.8s ease-out forwards',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '.5' },
        },
        'fade-in-up': {
            '0%': { opacity: '0', transform: 'translateY(20px)' },
            '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [
    plugin(function({ addUtilities }) {
        addUtilities({
            '.animation-delay-100': { 'animation-delay': '100ms' },
            '.animation-delay-200': { 'animation-delay': '200ms' },
            '.animation-delay-300': { 'animation-delay': '300ms' },
            '.animation-delay-400': { 'animation-delay': '400ms' },
            '.animation-delay-500': { 'animation-delay': '500ms' },
            '.animation-delay-700': { 'animation-delay': '700ms' },
            '.animation-delay-900': { 'animation-delay': '900ms' },
        })
    })
  ],
};

export default config;
