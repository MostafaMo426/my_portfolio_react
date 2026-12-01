import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#0D1117',
        'background-deep': '#070D18',
        'background-hero': '#0A1628',
        surface: '#161B22',
        'surface-elevated': '#1C2128',
        'footer-bg': '#080D14',
        border: '#30363D',
        'text-primary': '#E6EDF3',
        'text-secondary': '#8B949E',
        'text-muted': '#484F58',
        'flutter-blue-light': '#54C5F8',
        'flutter-blue-dark': '#0175C2',
        'dart-teal': '#00B4AB',
        'accent-blue': '#0080FF',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'blue-glow': '0 0 20px 2px rgba(84, 197, 248, 0.25)',
        'teal-glow': '0 0 20px 2px rgba(0, 180, 171, 0.25)',
        card: '0 8px 24px rgba(0, 0, 0, 0.4), 0 16px 48px rgba(1, 117, 194, 0.08)',
      },
      backgroundImage: {
        'primary-gradient': 'linear-gradient(135deg, #54C5F8 0%, #0175C2 100%)',
        'hero-gradient': 'linear-gradient(180deg, #0D1117 0%, #070D18 100%)',
        'hero-alt-gradient': 'linear-gradient(180deg, #0D1117 0%, #0A1628 100%)',
        'card-gradient': 'linear-gradient(135deg, #161B22 0%, #1C2128 100%)',
        'teal-gradient': 'linear-gradient(135deg, #00B4AB 0%, #0080FF 100%)',
      },
    },
  },
  plugins: [],
} satisfies Config;
