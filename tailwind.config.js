/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#142D4E',
          secondary: '#203F61',
        },
        teal: {
          DEFAULT: '#13A89E',
          dark: '#087F78',
        },
        mint: {
          soft: '#E7F7F4',
        },
        canvas: '#F5F8FA',
        surface: '#FFFFFF',
        ink: {
          primary: '#182B3A',
          secondary: '#718096',
        },
        border: {
          subtle: '#E5EDF1',
        },
        ai: {
          violet: '#8067D8',
        },
        status: {
          success: '#239B70',
          warning: '#E6A23C',
          danger: '#D9535D',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        body: ['Inter', '"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(20, 45, 78, 0.04), 0 6px 18px rgba(20, 45, 78, 0.05)',
        'card-hover': '0 4px 12px rgba(20, 45, 78, 0.06), 0 12px 28px rgba(20, 45, 78, 0.08)',
        floating: '0 16px 40px rgba(20, 45, 78, 0.12)',
      },
      borderRadius: {
        card: '14px',
        'card-lg': '18px',
      },
    },
  },
  plugins: [],
};
