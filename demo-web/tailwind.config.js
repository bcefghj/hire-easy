/** @type {import('tailwindcss').Config} */
// 色板与阴影直接复刻电脑版 App源码_hireeasy/tailwind.config.js，保证视觉一致
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef6ff',
          100: '#d9ecff',
          200: '#bcdcff',
          300: '#8ec5ff',
          400: '#59a4ff',
          500: '#3380fb',
          600: '#1f62f0',
          700: '#1a4ddc',
          800: '#1c40b2',
          900: '#1d3a8c'
        },
        ink: {
          50: '#f6f7f9',
          100: '#eceef2',
          200: '#d5dae2',
          300: '#b0bac9',
          400: '#8593a8',
          500: '#65748c',
          600: '#505d73',
          700: '#424c5e',
          800: '#3a4250',
          900: '#343a45',
          950: '#23272f'
        }
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"PingFang SC"',
          '"Microsoft YaHei"',
          'Inter',
          'system-ui',
          'sans-serif'
        ]
      },
      boxShadow: {
        soft: '0 1px 2px rgba(16,24,40,0.04), 0 1px 3px rgba(16,24,40,0.06)',
        card: '0 4px 16px rgba(16,24,40,0.08)',
        float: '0 12px 40px rgba(16,24,40,0.16)'
      },
      keyframes: {
        shimmer: {
          '100%': { transform: 'translateX(100%)' }
        }
      },
      animation: {
        shimmer: 'shimmer 1.4s infinite'
      }
    }
  },
  plugins: []
}
