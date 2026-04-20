/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#2d3580',
          dark: '#1c2e6b',
        },
        coral: {
          DEFAULT: '#e05a2b',
          light: '#f07040',
          pale: '#fdf0eb',
        },
        'warm-gray': '#f7f4f1',
        teal: {
          DEFAULT: '#2db5b5',
          light: '#e0f4f4',
        },
        'text-mid': '#666666',
      },
      fontFamily: {
        nunito: ['Nunito', 'sans-serif'],
      },
      boxShadow: {
        warm: '0 6px 20px rgba(224,90,43,.35)',
        card: '0 4px 20px rgba(0,0,0,.04)',
        'card-hover': '0 10px 30px rgba(45,53,128,.08)',
      }
    },
  },
  plugins: [],
}