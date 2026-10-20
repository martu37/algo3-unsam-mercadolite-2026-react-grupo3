// src/styles/theme.ts
import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  cssVariables: true,
  palette: {
    primary: { main: '#4f46e5' },
    background: { default: '#f4f6f8', paper: '#ffffff' },
    success: { main: '#16a34a' },
    error: { main: '#dc2626' },
  },
  shape: { borderRadius: 8 },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { textTransform: 'none' } },
    },
  },
  typography: {
    h6: { fontWeight: 700 },
  },
})