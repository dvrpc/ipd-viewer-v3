import { createTheme } from '@mui/material';

const theme = createTheme({
  typography: {
    h1: {
      fontSize: '28px',
      fontWeight: 700,
    },
    h2: {
      fontSize: '22px',
      fontWeight: 700,
      color: '#434343',
    },
    h3: {
      fontSize: '18px',
      color: '#434343',
    },
    body1: {
      fontSize: '14px'
    }
  },
  palette: {
    primary: {
      main: '#989898',
      dark: '#434343',
      light: '#ededed',
    },
    secondary: {
      main: '#8a8a8a',
      dark: '#0c0c0c',
      light: '#f5f5f5',
    },
  },
});

export default theme;
