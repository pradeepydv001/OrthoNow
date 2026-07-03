/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0fdfa',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488', // Primary Teal
          700: '#0f766e', // Primary Dark Teal
          800: '#115e59',
          900: '#134e4a',
        },
        navy: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b', // Deep Slate
          950: '#0f172a', // Royal Navy/Black
        },
        medical: {
          blue: '#2563eb',   // Trustworthy Blue
          sky: '#38bdf8',    // Accent Sky
          green: '#10b981',  // Success Green
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 4px 20px -2px rgba(13, 148, 136, 0.08), 0 2px 15px -4px rgba(15, 23, 42, 0.06)',
        'premium-hover': '0 12px 30px -4px rgba(13, 148, 136, 0.15), 0 4px 20px -8px rgba(15, 23, 42, 0.1)',
        'glass': '0 8px 32px 0 rgba(15, 23, 42, 0.05)',
      },
      backdropBlur: {
        'xs': '2px',
      }
    },
  },
  plugins: [],
}
