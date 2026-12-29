/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        coral: '#FD796C',
        'coral-dark': '#CA6155',
        peach: '#FEBA8B',
        ink: '#2E2F31',
        outline: '#1E1F21',
        gray: '#444547',
        // Theme-driven: white = foreground, black = background (swapped in light mode).
        white: 'rgb(var(--c-white) / <alpha-value>)',
        black: 'rgb(var(--c-black) / <alpha-value>)',
        paper: '#F5F5F7',
      },
      fontFamily: {
        pixel: ['Silkscreen', 'Courier New', 'monospace'],
        mono: ['JetBrains Mono', 'Courier New', 'monospace'],
        sans: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
