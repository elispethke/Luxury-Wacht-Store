/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#0a0907',
          50:  '#1a1814',
          100: '#141210',
          200: '#0f0e0b',
        },
        gold: {
          light:   '#e8d5a3',
          DEFAULT: '#c9a96e',
          dark:    '#a07840',
          muted:   '#8b7355',
        },
        ivory: {
          DEFAULT: '#f5f0e8',
          warm:    '#f0ebe3',
          muted:   '#c8bfb0',
          subtle:  '#6b6560',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans:  ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        luxury:   '0.25em',
        widest2:  '0.35em',
        luxury2:  '0.32em',
        luxury3:  '0.38em',
        luxury4:  '0.48em',
        luxury5:  '0.24em',
        luxury6:  '0.40em',
        luxury7:  '0.28em',
        luxury8:  '0.22em',
        luxury9:  '0.36em',
      },
      backgroundImage: {
        'gold-gradient':  'linear-gradient(135deg, #e8d5a3 0%, #c9a96e 55%, #a07840 100%)',
        'dark-gradient':  'linear-gradient(180deg, #0a0907 0%, #14120f 100%)',
        'vignette':       'radial-gradient(ellipse at center, transparent 32%, rgba(4,3,2,0.80) 100%)',
        'letterbox':      'linear-gradient(to bottom, rgba(4,3,2,0.76) 0%, transparent 13%, transparent 83%, rgba(4,3,2,0.90) 100%)',
        'scan-gold':      'linear-gradient(to right, transparent, rgba(201,169,110,0.88) 30%, rgba(201,169,110,0.88) 70%, transparent)',
        'scroll-fade':    'linear-gradient(to bottom, rgba(201,169,110,0.65), transparent)',
        'divider-gold':   'linear-gradient(to right, transparent, rgba(201,169,110,0.65), transparent)',
        'card-shine':     'linear-gradient(135deg, rgba(201,169,110,0.07) 0%, transparent 50%)',
        'section-fade':   'linear-gradient(to bottom, #040302 0%, #080604 50%, #040302 100%)',
      },
      animation: {
        'fade-up':    'fadeUp 0.8s ease forwards',
        shimmer:      'shimmer 2s linear infinite',
        'scroll-pulse': 'scrollPulse 2.4s ease-in-out infinite',
        spin:         'spin 0.8s linear infinite',
      },
      keyframes: {
        fadeUp:    { '0%': { opacity: '0', transform: 'translateY(24px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        shimmer:   { '0%': { backgroundPosition: '-200% center' }, '100%': { backgroundPosition: '200% center' } },
        scrollPulse: { '0%,100%': { opacity: '.5', transform: 'scaleY(1)' }, '50%': { opacity: '1', transform: 'scaleY(1.15)' } },
      },
    },
  },
  plugins: [],
};

