/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Earthy-premium palette — signals land, permanence, trust.
        bg: {
          primary: '#FAF9F6', // warm off-white
          secondary: '#F0EDE4', // soft sand for section breaks
        },
        ink: {
          primary: '#1C1B19', // warm charcoal, near-black
          secondary: '#6B6A63', // muted grey-brown body text
        },
        accent: {
          DEFAULT: '#8B6B3D', // muted gold / bronze
          soft: '#A98A57',
          deep: '#2E3B2F', // deep forest green — premium contrast blocks
          forest: '#3C4B3D',
        },
        line: '#E5E2D8', // subtle border
      },
      fontFamily: {
        serif: ['Fraunces', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display': ['clamp(2.75rem, 6vw, 5rem)', { lineHeight: '1.02', letterSpacing: '-0.02em' }],
        'hero': ['clamp(2.25rem, 5vw, 4rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
      },
      maxWidth: {
        content: '1240px',
      },
      spacing: {
        4.5: '1.125rem',
      },
      boxShadow: {
        soft: '0 4px 24px -8px rgba(28, 27, 25, 0.10)',
        card: '0 10px 40px -12px rgba(28, 27, 25, 0.16)',
        lift: '0 24px 60px -20px rgba(28, 27, 25, 0.28)',
      },
      borderRadius: {
        xl: '0.875rem',
      },
      letterSpacing: {
        eyebrow: '0.18em',
      },
      transitionTimingFunction: {
        premium: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'kenburns': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.12)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) both',
        'kenburns': 'kenburns 18s ease-out both',
      },
    },
  },
  plugins: [],
}
