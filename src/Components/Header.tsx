import { Box, Button, IconButton, Link, Tooltip, Typography, styled } from '@mui/material';
import { HEADER_HEIGHT } from '../consts';
import HomeIcon from '@mui/icons-material/Home';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAppSelector } from '../redux/hooks';
import PrintComponent from './Export/Print/PrintComponent';
import { useDispatch } from 'react-redux';
import { resetState } from '../redux/slices/dataSlice';
import '../index.css';
import DVRPC_MINI from '../assets/images/dvrpc-mini.svg';
import CSVComponent from './Export/CSV/CSVComponent';
import InfoIcon from '@mui/icons-material/Info';

const StyledButton = styled(Button)(({ theme }) => ({
  marginRight: 12,
  backgroundColor: theme.palette.primary.light,
  '&:hover': {
    background: theme.palette.primary.main,
  },
  paddingLeft: 12,
}));

function Header() {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const selectedId = useAppSelector((state) => state.data.selectedId);
  const isHome = location.pathname === '/';

  const handleClick = (route: string) => {
    navigate(route);
    dispatch(resetState());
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
      // bgcolor="#434343"
      boxShadow={2}
      zIndex={1}
      sx={{
        background: 'linear-gradient(to right, #293890, #41B7C4)',
      }}
    >
      <Box display="flex" paddingLeft={2} alignItems="center">
        <Link href="https://www.dvrpc.org/" target="_blank" marginTop="12px">
          <img src={DVRPC_MINI} alt="dvrpc logo" height="46px" />
        </Link>
        <Typography fontSize="2em" fontWeight={200} marginX={2} color="white">
          |
        </Typography>
        <Typography variant="h1" color="white">
          Equity Analysis for the Greater Philadelphia Region
        </Typography>
      </Box>
      <Box display="flex" flexDirection="row">
        {isHome ? (
          <StyledButton onClick={() => handleClick('/map')} variant="contained">
            <LocationOnIcon />
            <Typography marginLeft={1} variant="body1">
              View Map
            </Typography>
          </StyledButton>
        ) : (
          <Box>
            {selectedId !== '' && (
              <>
                <Tooltip
                  title="Data Dictionary"
                  placement="left"
                  arrow
                  slotProps={{
                    popper: {
                      modifiers: [
                        {
                          name: 'offset',
                          options: {
                            offset: [0, -14],
                          },
                        },
                      ],
                    },
                  }}
                >
                  <IconButton
                    sx={{ color: 'black' }}
                    href="https://dvrpc-dvrpcgis.opendata.arcgis.com/datasets/dvrpcgis::indicators-of-potential-disadvantage/about"
                    target="_blank"
                  >
                    <InfoIcon />
                  </IconButton>
                </Tooltip>
                <CSVComponent />
                <PrintComponent />
              </>
            )}
            <StyledButton onClick={() => handleClick('/')} variant="contained">
              <HomeIcon />
              <Typography marginLeft={1} variant="body1">
                Home
              </Typography>
            </StyledButton>
          </Box>
        )}
      </Box>
    </Box>
  );
}

export default Header;
