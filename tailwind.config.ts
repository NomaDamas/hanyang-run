import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['var(--font-noto-serif-kr)', 'Georgia', 'serif'],
      },
      colors: {
        ink: '#1a1a1a',
        paper: '#f5efe0',
        vermilion: '#9c2a1a',
        jade: '#3a5a40',
        gold: '#b08d57',
        mist: '#c8c0b0',
      },
    },
  },
  plugins: [],
};

export default config;
