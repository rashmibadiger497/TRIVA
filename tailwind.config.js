/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        space: { DEFAULT: '#0B0E14', 2: '#10141D', 3: '#161B28' },
        neon: { pink: '#FF007A', cyan: '#00E5FF', violet: '#9D4EDD', green: '#00FFA3', amber: '#FFB800', red: '#FF3B5C' },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Outfit', 'sans-serif'],
        body: ['Outfit', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
