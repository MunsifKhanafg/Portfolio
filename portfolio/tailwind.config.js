/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Sora"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        // Soft off-white instead of pure #fff: easier on the eyes on dark
        // backgrounds (same approach as Apple, Linear and Vercel).
        // Every text-white / bg-white in the site picks this up.
        white: '#F5F5F7',
        // Slightly lighter than Tailwind's default so small grey labels pass
        // WCAG AA contrast (4.5:1) on the dark background.
        slate: {
          500: '#8391a7',
        },
        base: {
          950: '#0a0c10',
          900: '#0e1117',
          850: '#12161d',
          800: '#161b24',
          700: '#1e2430',
          600: '#2a3140',
        },
        accent: {
          DEFAULT: '#7dd3fc',
          violet: '#a78bfa',
          emerald: '#34d399',
        },
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(125, 211, 252, 0.35)',
        'glow-violet': '0 0 40px -10px rgba(167, 139, 250, 0.35)',
        glass: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      backdropBlur: {
        xs: '2px',
      },
      backgroundImage: {
        'grid-pattern':
          'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
        'radial-fade':
          'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(125,211,252,0.15), transparent)',
      },
      animation: {
        'fade-up': 'fadeUp 0.8s ease forwards',
        float: 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
        blink: 'blink 1.2s step-end infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(24px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 },
        },
      },
    },
  },
  plugins: [],
}
