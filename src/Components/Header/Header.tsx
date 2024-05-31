import { Box, Typography } from '@mui/material';

function Header() {
  return (
    <Box
      className="header"
      alignItems='center'
      display='flex'
      paddingX={2}
      boxShadow={2}
      zIndex={1}
    >
      <img
        src='src/assets/dvrpclogo_full_white.png'
        height={35}
      />
      <Typography variant='h1' color='white' paddingLeft={2}>Equity Analysis for the Greater Philadelphia Region</Typography>
    </Box>
  );
}

export default Header;
