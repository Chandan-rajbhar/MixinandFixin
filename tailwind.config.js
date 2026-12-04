/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      screens: {
        tablet: {
          raw: '(min-width: 768px) and (max-width: 1024px), (min-width: 1025px) and (hover: none), (min-width: 1025px) and (pointer: coarse)',
        },
      },
      colors: {
        bg: 'var(--color-bg)',
        surface: 'var(--color-surface)',
        'surface-low': 'var(--color-surface-low)',
        'surface-tint': 'var(--color-surface-tint)',
        hero: 'var(--color-hero)',
        heroText: 'var(--color-hero-text)',
        accent: 'var(--color-accent)',
        onAccent: 'var(--color-on-accent)',
        ink: 'var(--color-ink)',
        muted: 'var(--color-muted)',
        border: 'var(--color-border)',
        primary: 'var(--color-primary)',
        'on-primary': 'var(--color-on-primary)',
        'primary-tint': 'var(--color-primary-tint)',
        'gold-text': 'var(--color-gold-text)',
        'gold-tint': 'var(--color-gold-tint)',
        success: 'var(--color-success)',
        warning: 'var(--color-warning)',
        danger: 'var(--color-danger)',
      },
      fontFamily: {
        sans: ['"Roboto"', 'system-ui', 'sans-serif'],
        display: ['"Roboto"', 'system-ui', 'sans-serif'],
        brand: ['"Roboto"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '22px',
        'card-lg': '26px',
        badge: '12px',
      },
      boxShadow: {
        soft: '0 8px 24px -6px var(--color-shadow)',
        nav: '0 10px 30px -5px var(--color-shadow-strong)',
      },
    },
  },
  plugins: [],
};
