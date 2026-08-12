/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Dark evidence-room base
        noir: {
          50: '#e8e6e1',
          100: '#c9c5bc',
          200: '#a09a8e',
          300: '#6e6a60',
          400: '#4a463e',
          500: '#332f28',
          600: '#252220',
          700: '#1a1816',
          800: '#131210',
          900: '#0c0b0a',
          950: '#060605',
        },
        // Warm dark brown — aged leather / old file folders
        leather: {
          50: '#f0e9dc',
          100: '#e0d3bf',
          200: '#c4b094',
          300: '#a4895f',
          400: '#8a6d44',
          500: '#6e5530',
          600: '#5a4427',
          700: '#43331d',
          800: '#2e2014',
          900: '#1c130a',
        },
        // Aged paper / parchment — light elements for contrast
        parchment: {
          50: '#faf6ee',
          100: '#f5efe1',
          200: '#ebe0c8',
          300: '#ddccaa',
          400: '#c9b487',
        },
        // Evidence red stamp
        evidence: {
          400: '#c44a3c',
          500: '#a4332b',
          600: '#8b2620',
          700: '#6e1d18',
          800: '#521410',
        },
        // Muted brass / gold accent
        brass: {
          400: '#c9a961',
          500: '#b8975a',
          600: '#9a7d48',
        },
      },
      fontFamily: {
        serif: ['"Special Elite"', '"Courier Prime"', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Special Elite"', 'serif'],
        mono: ['"Courier Prime"', '"Courier New"', 'monospace'],
      },
      backgroundImage: {
        'paper-texture':
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.82 0 0 0 0 0.76 0 0 0 0 0.64 0 0 0 0.06 0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E\")",
        'kraft-texture':
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.5' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.27 0 0 0 0 0.22 0 0 0 0 0.16 0 0 0 0.12 0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E\")",
        'grid-faint':
          'linear-gradient(to right, rgba(201,193,179,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(201,193,179,0.05) 1px, transparent 1px)',
        'evidence-vignette':
          'radial-gradient(ellipse at center, transparent 0%, transparent 50%, rgba(6,6,5,0.6) 100%)',
      },
      backgroundSize: {
        'grid-sm': '24px 24px',
      },
      keyframes: {
        stampIn: {
          '0%': { transform: 'rotate(-18deg) scale(2.2)', opacity: '0' },
          '60%': { transform: 'rotate(-10deg) scale(0.95)', opacity: '0.95' },
          '100%': { transform: 'rotate(-12deg) scale(1)', opacity: '0.9' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '45%': { opacity: '0.88' },
          '50%': { opacity: '0.78' },
          '55%': { opacity: '0.88' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 12px rgba(184,151,90,0.15)' },
          '50%': { boxShadow: '0 0 20px rgba(184,151,90,0.3)' },
        },
      },
      animation: {
        stamp: 'stampIn 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) forwards',
        fadeUp: 'fadeUp 0.6s ease-out forwards',
        slideIn: 'slideIn 0.35s cubic-bezier(0.2, 0.8, 0.2, 1) forwards',
        fadeIn: 'fadeIn 0.3s ease-out forwards',
        scaleIn: 'scaleIn 0.3s ease-out forwards',
        flicker: 'flicker 5s ease-in-out infinite',
        glow: 'glow 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
