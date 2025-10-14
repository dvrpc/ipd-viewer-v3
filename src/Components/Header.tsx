import { Box, Button, IconButton, Link, Tooltip, Typography, styled, useMediaQuery } from '@mui/material';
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
import theme from '../theme';

const StyledButton = styled(Button)(({ theme }) => ({
  [theme.breakpoints.up('sm')]: {
    paddingLeft: 12,
  },
  marginRight: 12,
  backgroundColor: theme.palette.primary.light,
  '&:hover': {
    background: theme.palette.primary.main,
  },
  minWidth: '52px',
}));

const StyledTitle = styled(Typography)(({ theme }) => ({
  [theme.breakpoints.down('xl')]: {
    fontSize: '22px',
  },

  [theme.breakpoints.down('md')]: {
    fontSize: '18px',
  },
}));

function Header() {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const selectedId = useAppSelector((state) => state.data.selectedId);
  const isHome = location.pathname === '/';
  const reduceSize = useMediaQuery(theme.breakpoints.down('lg'));
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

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
      zIndex={3}
      sx={{
        background: 'linear-gradient(to right, #293890, #41B7C4)',
      }}
    >
      <Box display="flex" paddingLeft={2} alignItems="center">
        <Link href="https://www.dvrpc.org/" target="_blank" marginTop="12px">
          <img src={DVRPC_MINI} alt="dvrpc logo" height={!reduceSize ? '46px' : '32px'} />
        </Link>
        <Typography fontSize="2em" fontWeight={200} marginX={!reduceSize ? 2 : 1} color="white">
          |
        </Typography>
        <StyledTitle variant="h1" color="white">
          Title VI Compliance Tool for the Greater Philadelphia Region
        </StyledTitle>
      </Box>
      <Box display="flex" flexDirection="row">
        {isHome ? (
          <StyledButton onClick={() => handleClick('/map')} variant="contained" aria-label="view map">
            <LocationOnIcon />
            {!reduceSize && (
              <Typography marginLeft={1} variant="body1">
                View Map
              </Typography>
            )}
          </StyledButton>
        ) : (
          <Box>
            {selectedId !== '' && !isMobile && (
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
                    href="https://dvrpc-dvrpcgis.opendata.arcgis.com/datasets/dvrpcgis::2023-tract-level-indicators-of-potential-disadvantage/about"
                    target="_blank"
                    aria-label="data dictionary"
                  >
                    <InfoIcon />
                  </IconButton>
                </Tooltip>
                <CSVComponent />
                <PrintComponent />
              </>
            )}
            <StyledButton onClick={() => handleClick('/')} variant="contained" aria-label="home">
              <HomeIcon />
              {!reduceSize && (
                <Typography marginLeft={1} variant="body1">
                  Home
                </Typography>
              )}
            </StyledButton>
          </Box>
        )}
      </Box>
    </Box>
  );
}

export default Header;
