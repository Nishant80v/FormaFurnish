import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  palette: {
    primary: {
      main: '#8B7355',
      light: '#A98B69',
      dark: '#6B5A45',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#7A9E9F',
      light: '#9BB3B4',
      dark: '#5A7A7B',
      contrastText: '#ffffff',
    },
    background: {
      default: '#FAF7F2',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#2D2D2D',
      secondary: '#666666',
      disabled: '#999999',
    },
    success: {
      main: '#27AE60',
      light: '#58D68D',
      dark: '#1E8449',
      contrastText: '#ffffff',
    },
    error: {
      main: '#E74C3C',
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
      main: '#7A9E9F',
      light: '#9BB3B4',
      dark: '#5A7A7B',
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
