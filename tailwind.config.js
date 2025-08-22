/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#EC4899', // Rose 500
          dark: '#BE185D',   // Rose 700
          light: '#FBCFE8',  // Rose 200
        },
        secondary: {
          DEFAULT: '#6366F1', // Indigo 500
          dark: '#4338CA',    // Indigo 700
          light: '#C7D2FE',   // Indigo 200
        },
        accent: {
          DEFAULT: '#FBBF24', // Amber 400
          dark: '#D97706',    // Amber 600
        },
        neutral: {
          DEFAULT: '#F9FAFB', // Gray 50
          dark: '#1F2937',    // Gray 800
          medium: '#6B7280',  // Gray 500
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Merriweather', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        }
      }
    },
  },
  plugins: [],
}