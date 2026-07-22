/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: [
    './index.html',
    './src/**/*.{ts,tsx,js,jsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      colors: {
        bg: '#080c10',
        surface: {
          DEFAULT: '#0d1218',
          2: '#151b24',
          3: '#1e2630',
        },
        border: {
          DEFAULT: '#232d3a',
          hi: '#334155',
        },
        text: {
          DEFAULT: '#e8ecf1',
          dim: '#94a3b8',
          muted: '#64748b',
        },
        amber: {
          DEFAULT: '#f59e0b',
          glow: 'rgba(245, 158, 11, 0.25)',
          dim: 'rgba(245, 158, 11, 0.15)',
        },
        violet: {
          DEFAULT: '#a855f7',
          glow: 'rgba(168, 85, 247, 0.25)',
          dim: 'rgba(168, 85, 247, 0.15)',
        },
        emerald: {
          DEFAULT: '#0ae5a1',
          dim: 'rgba(10, 229, 161, 0.15)',
        },
        crimson: {
          DEFAULT: '#ff4560',
          dim: 'rgba(255, 69, 96, 0.15)',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'Inter', '-apple-system', 'sans-serif'],
        mono: ['DM Mono', 'JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'amber-glow': '0 0 24px rgba(245, 158, 11, 0.25)',
        'violet-glow': '0 0 24px rgba(168, 85, 247, 0.25)',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.4' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'scale(0.98)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideLeft: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
      animation: {
        pulseGlow: 'pulseGlow 2s infinite',
        fadeIn: 'fadeIn 0.2s ease-out forwards',
        slideLeft: 'slideLeft 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
    },
  },
  plugins: [],
};
