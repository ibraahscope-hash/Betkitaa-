
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        brand: {
          // New brand palette
          primary: '#163F37',        // Deep brand green
          primaryDark: '#0E2A24',    // Darker variant for backgrounds
          primaryLight: '#1F574C',   // Lighter variant for cards
          secondary: '#0AF4AF',      // Vibrant mint accent
          secondaryDim: 'rgba(10, 244, 175, 0.12)',
          white: '#FFFFFF',
          // Legacy aliases mapped to new palette so existing pages keep working
          bg: '#0A1F1B',
          card: '#163F37',
          border: 'rgba(10, 244, 175, 0.12)',
          mint: '#0AF4AF',
          mintDark: 'rgba(10, 244, 175, 0.12)',
          muted: '#8BA39B',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}
