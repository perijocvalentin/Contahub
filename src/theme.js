import { createTheme } from '@mui/material';

const baseTypography = {
  fontFamily: '"Roboto", -apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Arial, sans-serif',
  h4: { fontWeight: 700 },
  h6: { fontWeight: 600 },
};

const components = {
  MuiButton: {
    styleOverrides: {
      root: { textTransform: 'none', borderRadius: 8 },
    },
  },
  MuiPaper: {
    styleOverrides: {
      root: { borderRadius: 12 },
    },
  },
  MuiCard: {
    styleOverrides: {
      root: { borderRadius: 12 },
    },
  },
};

export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#1976d2' },
    secondary: { main: '#6e6e73' },
    background: { default: '#f5f5f7', paper: '#ffffff' },
  },
  shape: { borderRadius: 12 },
  typography: baseTypography,
  components,
});

export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#90caf9' },
    secondary: { main: '#a1a1a6' },
    background: { default: '#121212', paper: '#1e1e1e' },
  },
  shape: { borderRadius: 12 },
  typography: baseTypography,
  components,
});

export default lightTheme;