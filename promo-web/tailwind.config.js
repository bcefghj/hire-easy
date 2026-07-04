/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0B1F3A',
        brand: { DEFAULT: '#2E5BFF', dark: '#1E3FB3', soft: '#EAF1FF' },
        cyan2: '#13C2C2',
        amber2: '#F59E0B',
        emerald2: '#10B981'
      },
      fontFamily: {
        sans: ['"PingFang SC"', '"Microsoft YaHei"', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        card: '0 2px 16px rgba(11,31,58,0.08)',
        float: '0 8px 32px rgba(11,31,58,0.16)'
      },
      keyframes: {
        floaty: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        floaty2: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-14px)' } },
        fadeUp: { '0%': { opacity: '0', transform: 'translateY(16px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        pulse2: { '0%,100%': { opacity: '1' }, '50%': { opacity: '0.5' } },
        aurora: {
          '0%': { transform: 'translate3d(0,0,0) rotate(0deg) scale(1)' },
          '33%': { transform: 'translate3d(6%,-8%,0) rotate(40deg) scale(1.15)' },
          '66%': { transform: 'translate3d(-6%,6%,0) rotate(-30deg) scale(0.95)' },
          '100%': { transform: 'translate3d(0,0,0) rotate(0deg) scale(1)' }
        },
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        marqueeRev: { '0%': { transform: 'translateX(-50%)' }, '100%': { transform: 'translateX(0)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        flowDash: { to: { strokeDashoffset: '-24' } },
        blink: { '0%,100%': { opacity: '1' }, '50%': { opacity: '0' } },
        glow: { '0%,100%': { opacity: '0.5' }, '50%': { opacity: '1' } },
        spinSlow: { to: { transform: 'rotate(360deg)' } },
        orbit: { from: { transform: 'rotate(0deg) translateX(var(--r)) rotate(0deg)' }, to: { transform: 'rotate(360deg) translateX(var(--r)) rotate(-360deg)' } }
      },
      animation: {
        floaty: 'floaty 4s ease-in-out infinite',
        floaty2: 'floaty2 6s ease-in-out infinite',
        fadeUp: 'fadeUp 0.6s ease-out both',
        pulse2: 'pulse2 1.4s ease-in-out infinite',
        aurora: 'aurora 18s ease-in-out infinite',
        marquee: 'marquee 42s linear infinite',
        marqueeRev: 'marqueeRev 42s linear infinite',
        shimmer: 'shimmer 2.4s linear infinite',
        flowDash: 'flowDash 0.9s linear infinite',
        blink: 'blink 1s step-end infinite',
        glow: 'glow 2.6s ease-in-out infinite',
        spinSlow: 'spinSlow 26s linear infinite'
      }
    }
  },
  plugins: []
}
