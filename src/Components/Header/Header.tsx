import { Box, Button, Typography, styled } from '@mui/material';
import { HEADER_HEIGHT } from '../../consts';
import HomeIcon from '@mui/icons-material/Home';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAppSelector } from '../../redux/hooks';
import PrintComponent from '../Print/PrintComponent';
import dvrpcLogoUrl from '../../assets/dvrpclogo_full_white.png';
import { useDispatch } from 'react-redux';
import { resetState } from '../../redux/slices/dataSlice';

const StyledHomeButton = styled(Button)(({ theme }) => ({
  marginRight: 12,
  backgroundColor: theme.palette.secondary.light,
  '&:hover': {
    background: theme.palette.primary.light,
  },
  paddingLeft: 12,
}));

function Header() {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const tractData = useAppSelector((state) => state.data.selectedTractData);
  const isHome = location.pathname === '/';

  const handleClick = () => {
    navigate(isHome ? '/map' : '/');
    dispatch(resetState())
  };

  return (
    <Box
      display="flex"
      position="fixed"
      top={0}
      alignItems="center"
      justifyContent="space-between"
      width="100%"
      height={HEADER_HEIGHT}
      bgcolor="#434343"
      boxShadow={2}
      zIndex={10}
    >
      <Box display="flex" paddingLeft={2}>
        <img src={dvrpcLogoUrl} height={35} alt="dvrpc logo" />
        <Typography variant="h1" color="white" paddingLeft={2}>
          Equity Analysis for the Greater Philadelphia Region
        </Typography>
      </Box>
      {isHome ? (
        <StyledHomeButton onClick={handleClick} variant="contained">
          <LocationOnIcon />
          <Typography marginLeft={1} variant="body1">
            View Map
          </Typography>
        </StyledHomeButton>
      ) : (
        <Box>
          {tractData.length > 0 && <PrintComponent />}
          <StyledHomeButton onClick={handleClick} variant="contained">
            <HomeIcon />
            <Typography marginLeft={1} variant="body1">
              Home
            </Typography>
          </StyledHomeButton>
        </Box>
      )}
    </Box>
  );
}

export default Header;
