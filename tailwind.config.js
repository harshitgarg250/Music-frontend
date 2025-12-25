import animate from 'tailwindcss-animate'

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    container: {
      center: true,
      padding: '1rem',
      screens: {
        '2xl': '1280px',
      },
    },
    extend: {
      colors: {
        background: 'hsl(222, 22%, 8%)',
        foreground: 'hsl(0, 0%, 100%)',
        muted: 'hsl(220, 14%, 20%)',
        card: 'hsl(220, 18%, 14%)',
        accent: 'hsl(156, 72%, 65%)',
        accentMuted: 'hsl(156, 50%, 45%)',
        border: 'hsl(220, 14%, 28%)',
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        lg: '16px',
        md: '12px',
        sm: '10px',
      },
      boxShadow: {
        soft: '0 10px 50px rgba(0,0,0,0.35)',
      },
      backgroundImage: {
        aurora:
          'radial-gradient(circle at 20% 20%, rgba(88,190,156,0.35), transparent 35%), radial-gradient(circle at 80% 0%, rgba(93,156,255,0.25), transparent 30%), radial-gradient(circle at 50% 100%, rgba(255,255,255,0.06), transparent 40%)',
      },
    },
  },
  plugins: [animate],
}
