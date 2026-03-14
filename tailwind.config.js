/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        'display': ['"Plus Jakarta Sans"', 'sans-serif'],
        'body':    ['"Inter"', 'sans-serif'],
        'mono':    ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        brand: {
          50: '#faf5ff', 100: '#f3e8ff', 200: '#e9d5ff', 300: '#d8b4fe',
          400: '#c4b5fd', 500: '#a78bfa', 600: '#8b5cf6', 700: '#7c3aed', 900: '#4c1d95',
        },
        surface: {
          DEFAULT: '#0F172A', card: '#1E293B', hover: '#293548',
          border: '#334155', muted: '#162032',
        },
        accent: {
          violet: '#C4B5FD', purple: '#A78BFA', indigo: '#818CF8',
          emerald: '#34D399', amber: '#FBBF24', rose: '#FB7185', cyan: '#67E8F9',
        }
      },
      backgroundImage: {
        'grid-pattern': "url(\"data:image/svg+xml,%3Csvg width='32' height='32' viewBox='0 0 32 32' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 .5H31.5V32' fill='none' stroke='%23334155' stroke-opacity='0.25'/%3E%3C/svg%3E\")",
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out', 'slide-up': 'slideUp 0.35s ease-out',
        'slide-in': 'slideIn 0.3s ease-out', 'scale-in': 'scaleIn 0.2s ease-out',
        'pulse-glow': 'pulseGlow 2.5s ease-in-out infinite', 'shimmer': 'shimmer 1.8s infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { transform: 'translateY(16px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
        slideIn: { '0%': { transform: 'translateX(-12px)', opacity: '0' }, '100%': { transform: 'translateX(0)', opacity: '1' } },
        scaleIn: { '0%': { transform: 'scale(0.95)', opacity: '0' }, '100%': { transform: 'scale(1)', opacity: '1' } },
        pulseGlow: { '0%,100%': { boxShadow: '0 0 20px rgba(167,139,250,0.3)' }, '50%': { boxShadow: '0 0 40px rgba(167,139,250,0.6)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-6px)' } },
      }
    },
  },
  plugins: [],
}
