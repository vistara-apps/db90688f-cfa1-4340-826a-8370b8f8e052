/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      // Design System Colors
      colors: {
        // Background colors
        bg: {
          DEFAULT: 'hsl(220, 30%, 15%)',
          secondary: 'hsl(220, 30%, 20%)',
          muted: 'hsl(220, 30%, 12%)',
        },
        // Surface colors
        surface: {
          DEFAULT: 'hsl(220, 30%, 20%)',
          elevated: 'hsl(220, 30%, 25%)',
          muted: 'hsl(220, 30%, 18%)',
        },
        // Primary brand colors
        primary: {
          DEFAULT: 'hsl(210, 80%, 50%)',
          50: 'hsl(210, 80%, 95%)',
          100: 'hsl(210, 80%, 90%)',
          200: 'hsl(210, 80%, 80%)',
          300: 'hsl(210, 80%, 70%)',
          400: 'hsl(210, 80%, 60%)',
          500: 'hsl(210, 80%, 50%)',
          600: 'hsl(210, 80%, 40%)',
          700: 'hsl(210, 80%, 30%)',
          800: 'hsl(210, 80%, 20%)',
          900: 'hsl(210, 80%, 10%)',
        },
        // Accent colors
        accent: {
          DEFAULT: 'hsl(160, 70%, 45%)',
          50: 'hsl(160, 70%, 95%)',
          100: 'hsl(160, 70%, 90%)',
          200: 'hsl(160, 70%, 80%)',
          300: 'hsl(160, 70%, 70%)',
          400: 'hsl(160, 70%, 60%)',
          500: 'hsl(160, 70%, 45%)',
          600: 'hsl(160, 70%, 35%)',
          700: 'hsl(160, 70%, 25%)',
          800: 'hsl(160, 70%, 15%)',
          900: 'hsl(160, 70%, 10%)',
        },
        // Text colors
        text: {
          primary: 'hsl(210, 15%, 95%)',
          secondary: 'hsl(210, 15%, 70%)',
          muted: 'hsl(210, 15%, 50%)',
          inverse: 'hsl(210, 15%, 10%)',
        },
        // Status colors
        success: {
          DEFAULT: 'hsl(142, 76%, 36%)',
          50: 'hsl(142, 76%, 95%)',
          500: 'hsl(142, 76%, 36%)',
          600: 'hsl(142, 76%, 30%)',
        },
        warning: {
          DEFAULT: 'hsl(38, 92%, 50%)',
          50: 'hsl(38, 92%, 95%)',
          500: 'hsl(38, 92%, 50%)',
          600: 'hsl(38, 92%, 40%)',
        },
        error: {
          DEFAULT: 'hsl(0, 84%, 60%)',
          50: 'hsl(0, 84%, 95%)',
          500: 'hsl(0, 84%, 60%)',
          600: 'hsl(0, 84%, 50%)',
        },
        // Border colors
        border: {
          DEFAULT: 'hsl(220, 30%, 30%)',
          muted: 'hsl(220, 30%, 25%)',
        },
      },
      
      // Typography
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      
      fontSize: {
        'display': ['2.25rem', { lineHeight: '2.5rem', fontWeight: '700' }],
        'heading': ['1.25rem', { lineHeight: '1.75rem', fontWeight: '600' }],
        'body': ['1rem', { lineHeight: '1.75rem', fontWeight: '400' }],
        'caption': ['0.875rem', { lineHeight: '1.25rem', fontWeight: '400' }],
      },

      // Spacing
      spacing: {
        'xs': '0.25rem',   // 4px
        'sm': '0.5rem',    // 8px
        'md': '0.75rem',   // 12px
        'lg': '1rem',      // 16px
        'xl': '1.5rem',    // 24px
        '2xl': '2rem',     // 32px
        '3xl': '3rem',     // 48px
      },

      // Border radius
      borderRadius: {
        'sm': '0.25rem',   // 4px
        'md': '0.5rem',    // 8px
        'lg': '0.75rem',   // 12px
        'xl': '1rem',      // 16px
      },

      // Shadows
      boxShadow: {
        'card': '0 4px 12px hsla(210, 15%, 70%, 0.15)',
        'elevated': '0 8px 24px hsla(210, 15%, 70%, 0.2)',
        'focus': '0 0 0 2px hsl(210, 80%, 50%)',
      },

      // Animation
      animation: {
        'fade-in': 'fadeIn 0.2s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },

      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },

      // Transitions
      transitionDuration: {
        'fast': '100ms',
        'base': '200ms',
        'slow': '300ms',
      },

      transitionTimingFunction: {
        'ease-in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },

      // Grid
      gridTemplateColumns: {
        'fluid': 'repeat(auto-fit, minmax(280px, 1fr))',
      },

      // Container
      container: {
        center: true,
        padding: '1rem',
        screens: {
          sm: '640px',
          md: '768px',
          lg: '1024px',
          xl: '1280px',
        },
      },

      // Backdrop blur
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [
    // Custom utilities
    function({ addUtilities, theme }) {
      const newUtilities = {
        '.text-balance': {
          'text-wrap': 'balance',
        },
        '.text-pretty': {
          'text-wrap': 'pretty',
        },
        '.safe-area-inset-top': {
          'padding-top': 'env(safe-area-inset-top)',
        },
        '.safe-area-inset-bottom': {
          'padding-bottom': 'env(safe-area-inset-bottom)',
        },
        '.safe-area-inset-left': {
          'padding-left': 'env(safe-area-inset-left)',
        },
        '.safe-area-inset-right': {
          'padding-right': 'env(safe-area-inset-right)',
        },
        '.touch-manipulation': {
          'touch-action': 'manipulation',
        },
        '.scrollbar-hide': {
          '-ms-overflow-style': 'none',
          'scrollbar-width': 'none',
          '&::-webkit-scrollbar': {
            display: 'none',
          },
        },
      };
      addUtilities(newUtilities);
    },
  ],
};

