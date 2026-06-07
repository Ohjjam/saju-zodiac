/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        night: { DEFAULT: '#3B3470', deep: '#241F4D', soft: '#6E66B8', mist: '#E9E7F7' },
        star: { DEFAULT: '#FFC94D', soft: '#FFE6A8', glow: '#FFF3D1' },
        blossom: { DEFAULT: '#FF9DBB', soft: '#FFD3E0' },
        mint: { DEFAULT: '#7FD8B6', soft: '#D4F3E6' },
        cream: '#FFFBF4',
        ink: { DEFAULT: '#39354F', soft: '#6B6685' },
      },
      fontFamily: {
        sans: ['Pretendard', 'system-ui', 'sans-serif'],
        round: ['Jua', 'Pretendard', 'sans-serif'],
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
        blob: '2.5rem',
      },
      boxShadow: {
        soft: '0 8px 30px rgba(59, 52, 112, 0.10)',
        glow: '0 0 24px rgba(255, 201, 77, 0.45)',
        card: '0 10px 40px rgba(59, 52, 112, 0.12)',
      },
      keyframes: {
        twinkle: {
          '0%, 100%': { opacity: '0.35', transform: 'scale(0.85)' },
          '50%': { opacity: '1', transform: 'scale(1.15)' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        pop: {
          '0%': { transform: 'scale(0.92)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      animation: {
        twinkle: 'twinkle 2.4s ease-in-out infinite',
        floaty: 'floaty 4s ease-in-out infinite',
        pop: 'pop 0.4s ease-out both',
      },
    },
  },
  plugins: [],
};
