// tailwind.config.js (ejemplo de configuración para integrar paleta institucional)
module.exports = {
  content: [
    './index.html',
    './**/*.html',
    './src/**/*.js'
  ],
  theme: {
    extend: {
      colors: {
        ups: {
          navy: '#002B5B',
          celeste: '#00A6ED',
          lightgray: '#F5F5F5'
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui']
      },
      keyframes: {
        fadeSlideIn: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      },
      animation: {
        'fade-slide': 'fadeSlideIn 700ms cubic-bezier(.16,.84,.35,1) both'
      }
    }
  },
  plugins: []
}