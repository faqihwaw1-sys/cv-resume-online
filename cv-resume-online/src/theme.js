import { createTheme } from '@mui/material/styles';

// Tema Light / Dark dibuat dari satu fungsi supaya mudah dijelaskan di video demo.
export const getTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      primary: { main: mode === 'light' ? '#0B6E6E' : '#4FD1C5' },
      secondary: { main: mode === 'light' ? '#B7791F' : '#F6C453' },
      background:
        mode === 'light'
          ? { default: '#F4F7F8', paper: '#FFFFFF' }
          : { default: '#0E1A1C', paper: '#142427' },
    },
    shape: { borderRadius: 10 },
    typography: {
      fontFamily: '"Plus Jakarta Sans", "Segoe UI", Roboto, Arial, sans-serif',
      h2: { fontWeight: 800, letterSpacing: '-0.03em' },
      h3: { fontWeight: 800, letterSpacing: '-0.02em' },
      h5: { fontWeight: 700 },
      h6: { fontWeight: 600 },
    },
    components: {
      MuiButton: {
        styleOverrides: { root: { textTransform: 'none', fontWeight: 600 } },
      },
    },
  });
