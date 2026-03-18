/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#0B0F19',
        surface: '#131B2A',
        surfaceHighlight: '#1A2333',
        primary: '#3B82F6',
        primaryHover: '#2563EB',
        textMain: '#F8FAFC',
        textMuted: '#94A3B8',
        borderContent: '#2dd4bf', 
        success: '#10B981',
        warning: '#F59E0B',
        danger: '#EF4444',
        borderCore: '#1E293B',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        "fade-in": "fadeIn 0.3s ease-out forwards",
        "slide-up": "slideUp 0.4s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: 0 },
          "100%": { transform: "translateY(0)", opacity: 1 },
        }
      }
    },
  },
  plugins: [],
}
