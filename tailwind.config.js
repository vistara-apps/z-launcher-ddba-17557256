
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(230, 70%, 50%)',
        accent: 'hsl(230, 70%, 60%)',
        bg: 'hsl(230, 30%, 95%)',
        surface: 'hsl(0, 0%, 100%)',
        text: 'hsl(230, 35%, 15%)',
        muted: 'hsl(230, 20%, 60%)',
        border: 'hsl(230, 15%, 85%)',
      },
      spacing: {
        sm: '8px',
        md: '12px',
        lg: '20px',
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '16px',
      },
      boxShadow: {
        card: '0 4px 12px hsla(230, 30%, 15%, 0.1)',
      },
      animation: {
        'fade-in': 'fadeIn 200ms cubic-bezier(0.32,0.72,0.23,1)',
        'slide-up': 'slideUp 200ms cubic-bezier(0.32,0.72,0.23,1)',
        'spin': 'spin 1s linear infinite',
      },
      fontFamily: {
        'display': ['Inter', 'system-ui', 'sans-serif'],
        'body': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
