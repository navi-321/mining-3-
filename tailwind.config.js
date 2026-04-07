/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        slate: {
          DEFAULT: '#1E293B',
          light: '#334155',
          dark: '#0F172A',
        },
        amber: {
          DEFAULT: '#F59E0B',
          light: '#FCD34D',
          muted: 'rgba(245,158,11,0.6)',
        },
        pearl: {
          DEFAULT: '#F8FAFC',
          warm: '#F1F5F9',
        },
        emerald: {
          DEFAULT: '#10B981',
          dim: 'rgba(16,185,129,0.2)',
        },
        foreground: '#1E293B',
        background: '#F8FAFC',
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display': ['clamp(2.8rem, 5vw, 4.5rem)', { lineHeight: '1.08', letterSpacing: '-0.02em' }],
        'display-sm': ['clamp(2rem, 3.5vw, 3rem)', { lineHeight: '1.12', letterSpacing: '-0.02em' }],
        'section-label': ['0.7rem', { lineHeight: '1', letterSpacing: '0.12em' }],
      },
      borderRadius: {
        lg: '0.75rem',
        xl: '1rem',
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      boxShadow: {
        'slate': '0 4px 32px rgba(30,41,59,0.18)',
        'amber': '0 8px 32px rgba(245,158,11,0.25)',
        'deep': '0 24px 64px rgba(30,41,59,0.22)',
      },
      backgroundImage: {
        'slate-gradient': 'linear-gradient(135deg, #1E293B 0%, #0F172A 100%)',
        'amber-gradient': 'linear-gradient(135deg, #F59E0B 0%, #FCD34D 100%)',
      },
    },
  },
  plugins: [],
};