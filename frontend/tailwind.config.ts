import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#4c1d95',
        },
        accent: {
          50: '#fdf2f8',
          100: '#fce7f3',
          200: '#fbcfe8',
          300: '#f9a8d4',
          400: '#f472b6',
          500: '#ec4899',
          600: '#db2777',
          700: '#be185d',
          800: '#9d174d',
          900: '#831843',
        },
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
        'gradient-hero': 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 75%, #4facfe 100%)',
        'gradient-card': 'linear-gradient(145deg, rgba(139,92,246,0.08) 0%, rgba(236,72,153,0.08) 100%)',
        'gradient-admin': 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'gradient-mesh': 'radial-gradient(at 40% 20%, rgba(139,92,246,0.15) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(236,72,153,0.12) 0px, transparent 50%), radial-gradient(at 0% 50%, rgba(59,130,246,0.1) 0px, transparent 50%)',
      },
      boxShadow: {
        'glow': '0 0 40px -10px rgba(139, 92, 246, 0.4)',
        'glow-admin': '0 0 40px -10px rgba(59, 130, 246, 0.4)',
        'glow-pink': '0 0 30px -5px rgba(236, 72, 153, 0.35)',
      },
      fontFamily: {
        sans: ['var(--font-outfit)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
