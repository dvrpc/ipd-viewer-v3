import { createTheme } from "@mui/material";

const theme = createTheme({
    typography: {
        h1: {
            fontSize: "28px",
            fontWeight: 700
        },
        h2: {
            fontSize: "22px",
            fontWeight: 700,
            color: '#434343',

        },
        h3: {
            fontSize: "18px",
            color: '#434343',

        }
    },
    palette: {
        primary: {
            main: '#989898',
            dark: '#434343',
            light: '#ededed'
        },
    },

})

export default theme;