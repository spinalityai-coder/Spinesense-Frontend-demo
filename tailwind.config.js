/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          primary: '#1E3A5F',
          secondary: '#0D9488',
          accent: '#F59E0B',
          danger: '#DC2626',
          success: '#16A34A',
          background: '#F9FAFB', // gray-50
        },
        fontFamily: {
          sans: ['Inter', 'sans-serif'],
          heading: ['Plus Jakarta Sans', 'sans-serif'],
        },
      },
    },
    plugins: [],
  }
