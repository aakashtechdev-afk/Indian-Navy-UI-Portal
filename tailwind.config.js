/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#003B6D',
          light: '#0A4D8C',
          dark: '#002A4F',
        },
        secondary: {
          DEFAULT: '#0A4D8C',
          light: '#1E88E5',
          dark: '#084075',
        },
        accent: {
          DEFAULT: '#1E88E5',
          light: '#42A5F5',
          dark: '#1565C0',
        },
        success: '#2E7D32',
        warning: '#F9A825',
        danger: '#C62828',
        background: '#F7FAFC',
        surface: '#FFFFFF',
        text: {
          primary: '#263238',
          secondary: '#546E7A',
          muted: '#90A4AE',
        },
        border: '#E4EAF2',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(0, 59, 109, 0.08)',
        'medium': '0 4px 16px rgba(0, 59, 109, 0.12)',
        'card': '0 2px 12px rgba(0, 59, 109, 0.06)',
      },
    },
  },
  plugins: [],
}
