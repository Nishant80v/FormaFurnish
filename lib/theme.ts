import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  typography: {
    fontFamily: "'Poppins', sans-serif",
    h1: {
      fontSize: '48px',
      fontWeight: 700,
      lineHeight: 1.2,
    },
    h2: {
      fontSize: '32px',
      fontWeight: 600,
      lineHeight: 1.3,
    },
    h3: {
      fontSize: '24px',
      fontWeight: 500,
      lineHeight: 1.4,
    },
    body1: {
      fontSize: '16px',
      fontWeight: 400,
      lineHeight: 1.6,
    },
    body2: {
      fontSize: '14px',
      fontWeight: 400,
      lineHeight: 1.5,
    },
  },
  palette: {
    primary: {
      main: '#4E342E',
      light: '#6D4C41',
      dark: '#3E2723',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#C49A6C',
      light: '#D4B896',
      dark: '#B08A5A',
      contrastText: '#ffffff',
    },
    background: {
      default: '#FAF9F7',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#212121',
      secondary: '#555555',
      disabled: '#999999',
    },
    success: {
      main: '#27AE60',
      light: '#58D68D',
      dark: '#1E8449',
      contrastText: '#ffffff',
    },
    error: {
      main: '#D32F2F',
      light: '#F1948A',
      dark: '#C0392B',
      contrastText: '#ffffff',
    },
    warning: {
      main: '#F39C12',
      light: '#F7DC6F',
      dark: '#D68910',
      contrastText: '#ffffff',
    },
    info: {
      main: '#4E342E',
      light: '#6D4C41',
      dark: '#3E2723',
      contrastText: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", sans-serif',
    h1: {
      color: '#2D2D2D',
      fontWeight: 700,
    },
    h2: {
      color: '#2D2D2D',
      fontWeight: 600,
    },
    h3: {
      color: '#2D2D2D',
      fontWeight: 600,
    },
    h4: {
      color: '#2D2D2D',
      fontWeight: 500,
    },
    h5: {
      color: '#2D2D2D',
      fontWeight: 500,
    },
    h6: {
      color: '#2D2D2D',
      fontWeight: 500,
    },
    body1: {
      color: '#2D2D2D',
    },
    body2: {
      color: '#666666',
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 500,
          borderRadius: 8,
        },
        contained: {
          backgroundColor: '#8B7355',
          '&:hover': {
            backgroundColor: '#A98B69',
          },
          '&:active': {
            backgroundColor: '#6B5A45',
          },
        },
        outlined: {
          borderColor: '#8B7355',
          color: '#8B7355',
          '&:hover': {
            borderColor: '#A98B69',
            backgroundColor: 'rgba(139, 115, 85, 0.04)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: '#FFFFFF',
          border: '1px solid #E5E5E5',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            '& fieldset': {
              borderColor: '#E5E5E5',
            },
            '&:hover fieldset': {
              borderColor: '#8B7355',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#8B7355',
            },
          },
        },
      },
    },
  },
})
