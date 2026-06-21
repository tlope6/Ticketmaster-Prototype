import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#15171c',
        paper: '#fafaf8',
        accent: '#d6452c',
      },
    },
  },
  plugins: [],
};

export default config;
