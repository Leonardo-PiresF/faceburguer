/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        bebas:  ['"Bebas Neue"', 'cursive'],
        poppins: ['Poppins', 'sans-serif'],
      },
      colors: {
        fb: {
          blue:         '#1877F2',
          'blue-dark':  '#0D65E0',
          'blue-light': '#E7F3FF',
          'blue-mid':   '#2D88FF',
          navy:         '#0A1628',
          yellow:       '#FFD60A',
          'yellow-dark':'#F4B400',
          bg:           '#F0F2F5',
          card:         '#FFFFFF',
          border:       '#CED0D4',
          'border-light':'#E4E6EB',
          text:         '#1C1E21',
          gray:         '#65676B',
          muted:        '#8A8D91',
          hover:        '#F2F2F2',
          green:        '#31A24C',
          red:          '#FA3E3E',
        },
      },
      keyframes: {
        'slide-right': {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(16px)', opacity: '0' },
          '100%': { transform: 'translateY(0)',  opacity: '1' },
        },
        'fade-in':   { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        'scale-in': {
          '0%':   { transform: 'scale(0.93)', opacity: '0' },
          '100%': { transform: 'scale(1)',    opacity: '1' },
        },
        'badge-pop': {
          '0%': { transform: 'scale(1)' }, '50%': { transform: 'scale(1.4)' }, '100%': { transform: 'scale(1)' },
        },
        'like-pop': {
          '0%':   { transform: 'scale(1)' },
          '40%':  { transform: 'scale(1.5)' },
          '70%':  { transform: 'scale(0.9)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        'slide-right': 'slide-right 0.32s cubic-bezier(0.22,1,0.36,1)',
        'slide-up':    'slide-up 0.28s ease-out',
        'fade-in':     'fade-in 0.22s ease-out',
        'scale-in':    'scale-in 0.26s cubic-bezier(0.22,1,0.36,1)',
        'badge-pop':   'badge-pop 0.28s ease-out',
        'like-pop':    'like-pop 0.4s ease-out',
      },
      boxShadow: {
        'fb-card':  '0 1px 2px rgba(0,0,0,.15)',
        'fb-card-hover': '0 4px 16px rgba(0,0,0,.18)',
        'fb-nav':   '0 2px 4px rgba(0,0,0,.25)',
        'blue-glow':'0 4px 20px rgba(24,119,242,.45)',
      },
    },
  },
  plugins: [],
}
