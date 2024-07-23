import { Typography, Link, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import MapIcon from '@mui/icons-material/Map';
import InfoIcon from '@mui/icons-material/Info';
import TableChartIcon from '@mui/icons-material/TableChart';
import { StyledCard, StyledLinkButton, StyledLinkButtonWrapper } from '../consts';

function LandingPageNavigator() {
  const navigate = useNavigate();

  const handleDataDownloadClick = () => {
    window.open(
      'https://dvrpc-dvrpcgis.opendata.arcgis.com/datasets/dvrpcgis::indicators-of-potential-disadvantage/about',
      '_blank',
    );
  };
  const handleClick = (route: string) => {
    navigate(route);
  };
  return (
    <StyledCard>
      <Box display="flex" marginTop={2} flexDirection="column" gap={2} marginBottom={2} paddingX={2}>
        <Typography textAlign="center" variant="h2">
          Navigate To Section
        </Typography>
        <Link variant="h3" href="#">
          Purpose of the Indicators of Potential Disadvantage (IPD)
        </Link>
        <Link variant="h3" href="#analysis">
          DVRPC Analysis
        </Link>
        <Link variant="h3" href="#guidelines">
          Equity Guidelines from Federal Agencies
        </Link>
        <Link variant="h3" href="#methodology">
          Methodology
        </Link>
        <Link variant="h3" href="#disclaimer">
          Data Disclaimer
        </Link>
        <Link variant="h3" href="#contact">
          Contact
        </Link>
      </Box>
      <Box display="flex" flexDirection="column" gap={2} paddingX={2} paddingTop={2}>
        <StyledLinkButton onClick={() => handleClick('/map')} variant="contained">
          <StyledLinkButtonWrapper>
            <MapIcon sx={{ fontSize: '50px' }} />
            <Box display="flex" flexDirection="column">
              <Typography fontWeight={700} marginLeft={1} variant="body1">
                VIEW MAP
              </Typography>
              <Typography fontWeight={700} marginLeft={1} variant="body1">
                Explore IPD Scoring and Analysis
              </Typography>
            </Box>
          </StyledLinkButtonWrapper>
        </StyledLinkButton>
        <StyledLinkButton onClick={() => handleClick('/indicators')} variant="contained">
          <StyledLinkButtonWrapper>
            <InfoIcon sx={{ fontSize: '50px' }} />
            <Box display="flex" flexDirection="column">
              <Typography fontWeight={700} marginLeft={1} variant="body1">
                IPD Indicators
              </Typography>
              <Typography fontWeight={700} marginLeft={1} variant="body1">
                Populations Identified for Equity Alayses
              </Typography>
            </Box>
          </StyledLinkButtonWrapper>
        </StyledLinkButton>
        <StyledLinkButton variant="contained" onClick={handleDataDownloadClick}>
          <StyledLinkButtonWrapper>
            <TableChartIcon sx={{ fontSize: '50px' }} />
            <Box display="flex" flexDirection="column">
              <Typography fontWeight={700} marginLeft={1} variant="body1">
                DATA DOWNLOAD
              </Typography>
              <Typography fontWeight={700} marginLeft={1} variant="body1">
                Access and download the data
              </Typography>
            </Box>
          </StyledLinkButtonWrapper>
        </StyledLinkButton>
      </Box>
    </StyledCard>
  );
}

export default LandingPageNavigator;
