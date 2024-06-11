import { Box, Typography } from '@mui/material';
import { HEADER_HEIGHT } from '../../consts';

function Header() {
  return (
    <Box
      display="flex"
      alignItems="center"
      width="100%"
      height={HEADER_HEIGHT}
      bgcolor="#434343"
      boxShadow={2}
      zIndex={1}
    >
      <Box display="flex" paddingLeft={2}>
        <img src="src/assets/dvrpclogo_full_white.png" height={35} />
        <Typography variant="h1" color="white" paddingLeft={2}>
          Equity Analysis for the Greater Philadelphia Region
        </Typography>
      </Box>
    </Box>
  );
}

export default Header;
