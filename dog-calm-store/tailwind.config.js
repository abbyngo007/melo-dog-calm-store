/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans:  ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        sky: {
          50:  '#f8faff',
          100: '#e8f1ff',
          200: '#c4d9ff',
          300: '#93bcff',
          400: '#6fa3ff',
          500: '#4f8cff',
          600: '#4f8cff',
          700: '#3b78f0',
          800: '#2860e1',
          900: '#1a4db5',
          950: '#0f2f7a',
        },
        neutral: {
          50:  '#fafafa',
          100: '#f5f5f5',
          150: '#efefef',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
        },
      },
      boxShadow: {
        xs:           '0 1px 2px rgba(79,140,255,0.06)',
        card:         '0 2px 8px rgba(79,140,255,0.07), 0 0 0 1px rgba(79,140,255,0.05)',
        'card-hover': '0 12px 40px rgba(79,140,255,0.16), 0 0 0 1px rgba(79,140,255,0.08)',
        modal:        '0 32px 80px rgba(79,140,255,0.22)',
        soft:         '0 2px 8px rgba(79,140,255,0.08)',
        glass:        '0 8px 32px rgba(79,140,255,0.10), inset 0 1px 0 rgba(255,255,255,0.8)',
        glow:         '0 0 0 4px rgba(79,140,255,0.20)',
        'header':     '0 1px 0 rgba(79,140,255,0.08), 0 4px 16px rgba(79,140,255,0.04)',
      },
      animation: {
        'slide-in-right':    'slideInRight 0.28s cubic-bezier(0.25,0.46,0.45,0.94)',
        'fade-up':           'fadeUp 0.25s ease-out',
        'fade-rise':         'fadeRise 0.9s cubic-bezier(0.16,1,0.3,1) both',
        'fade-rise-delay':   'fadeRise 0.9s cubic-bezier(0.16,1,0.3,1) 0.15s both',
        'fade-rise-delay-2': 'fadeRise 0.9s cubic-bezier(0.16,1,0.3,1) 0.3s both',
        'fade-rise-delay-3': 'fadeRise 0.9s cubic-bezier(0.16,1,0.3,1) 0.45s both',
        'pulse-soft':        'pulseSoft 3s ease-in-out infinite',
      },
      keyframes: {
        slideInRight: {
          from: { transform: 'translateX(100%)' },
          to:   { transform: 'translateX(0)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(6px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        fadeRise: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0.6' },
        },
      },
    },
  },
  plugins: [],
}
