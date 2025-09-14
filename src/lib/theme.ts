export const theme = {
  colors: {
    primary: {
      start: '#0ea5e9',
      end: '#22d3ee',
      gradient: 'linear-gradient(135deg, #0ea5e9 0%, #22d3ee 100%)',
    },
    surface: '#0b1220',
    accent: '#fb7185',
    text: {
      primary: '#ffffff',
      secondary: '#94a3b8',
      muted: '#64748b',
    },
    background: {
      primary: '#020617',
      secondary: '#0f172a',
      tertiary: '#1e293b',
    },
    border: '#334155',
  },
  typography: {
    fontFamily: {
      heading: ['Poppins', 'sans-serif'],
      body: ['Inter', 'sans-serif'],
    },
    fontSize: {
      body: '15px',
      bodyLarge: '16px',
    },
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '24px',
    '2xl': '32px',
    '3xl': '48px',
  },
  borderRadius: {
    card: '16px',
    pill: '9999px',
  },
  shadow: {
    card: '0 10px 30px rgba(0, 0, 0, 0.25)',
  },
  animation: {
    duration: '200ms',
    easing: 'ease-out',
  },
} as const;
