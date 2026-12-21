
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',

  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        twin: {
          bg: '#070b14',
          surface: '#0d1527',
          surfaceLight: '#14203d',
          border: '#1e2d4a',
          cyan: '#06b6d4',
          cyanGlow: '#22d3ee',
          teal: '#14b8a6',
          blue: '#0ea5e9',
          alert: '#f43f5e',
          warn: '#f59e0b',
          safe: '#10b981',
          textMuted: '#94a3b8',
        },
      },

      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'Courier New', 'monospace'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },

      boxShadow: {
        'glow-cyan': '0 0 20px -5px rgba(6, 182, 212, 0.3)',
        'glow-blue': '0 0 20px -5px rgba(14, 165, 233, 0.3)',
        'glow-alert': '0 0 20px -5px rgba(244, 63, 94, 0.3)',
      },

      animation: {
        'flow-pulse': 'flowPulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'water-wave': 'waterWave 8s linear infinite',
      },

      keyframes: {
        flowPulse: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '1' },
        },
        waterWave: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },

  plugins: [],
};
