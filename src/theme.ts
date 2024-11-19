import { createTheme } from '@mui/material';

declare module '@mui/material/styles' {
  interface BreakpointOverrides {
    xxl: true;
  }
}

const theme = createTheme({
  typography: {
    h1: {
      fontSize: '28px',
      fontWeight: 700,
    },
    h2: {
      fontSize: '22px',
      fontWeight: 700,
    },
    h3: {
      fontSize: '18px',
    },
    h4: {
      fontSize: '16px',
      fontWeight: 700,
    },
    body1: {
      fontSize: '14px',
    },
    body2: {
      fontSize: '16px',
    },
  },
  palette: {
    primary: {
      main: '#e4e4e4',
      dark: '#434343',
      light: '#f5f5f5',
    },
    secondary: {
      main: '#3169A8',
      dark: '#003B59',
      light: '#3B9FBA',
    },
  },
  components: {
    MuiLink: {
      defaultProps: {
        color: '#3169A8',
      },
    },
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 768,
      md: 950,
      lg: 1110,
      xl: 1270,
      xxl: 1536,
    },
  },
});

export default theme;
