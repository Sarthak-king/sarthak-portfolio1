/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        obsidian: '#060608',
        charcoal: '#0c0d12',
        surface: '#111218',
        accent: {
          blue: '#60a5fa',
          indigo: '#818cf8',
          violet: '#a78bfa',
        },
      },
      backgroundImage: {
        'gradient-accent': 'linear-gradient(135deg, #60a5fa 0%, #818cf8 50%, #a78bfa 100%)',
        'gradient-subtle': 'linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.01) 100%)',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.06)',
        'glow-soft': '0 0 40px -12px rgba(99, 102, 241, 0.28)',
        'glow-btn': '0 10px 30px -10px rgba(96, 165, 250, 0.45)',
      },
      animation: {
        'drift-slow': 'drift 18s ease-in-out infinite alternate',
        'drift-reverse': 'driftReverse 22s ease-in-out infinite alternate',
        'pulse-soft': 'pulseSoft 6s ease-in-out infinite',
      },
      keyframes: {
        drift: {
          '0%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '100%': { transform: 'translate3d(40px, -30px, 0) scale(1.08)' },
        },
        driftReverse: {
          '0%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '100%': { transform: 'translate3d(-35px, 25px, 0) scale(1.06)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '0.75' },
        },
      },
    },
  },
  plugins: [],
};
