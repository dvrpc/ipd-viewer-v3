import { Typography, Link, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import MapIcon from '@mui/icons-material/Map';
import InfoIcon from '@mui/icons-material/Info';
import TableChartIcon from '@mui/icons-material/TableChart';
import { StyledCard, StyledLinkButton, StyledLinkButtonTextWrapper, StyledLinkButtonWrapper } from '../consts';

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
      <Box display="flex" marginTop={2} flexDirection="column" gap={2} marginBottom={2} paddingX={2} overflow={'auto'}>
        <Typography variant="h2">Home</Typography>
        <Typography variant="h3">Jump To Section</Typography>
        <Link variant="body2" href="#">
          Purpose of the Indicators of Potential Disadvantage (IPD)
        </Link>
        <Link variant="body2" href="#analysis">
          DVRPC Analysis
        </Link>
        <Link variant="body2" href="#guidelines">
          Equity Guidelines from Federal Agencies
        </Link>
        <Link variant="body2" href="#methodology">
          Methodology
        </Link>
        <Link variant="body2" href="#disclaimer">
          Data Disclaimer
        </Link>
        <Link variant="body2" href="#contact">
          Contact
        </Link>
      </Box>
      <Box display="flex" flexDirection="column" gap={2} paddingX={2} paddingTop={2}>
        <StyledLinkButton onClick={() => handleClick('/map')} variant="contained">
          <StyledLinkButtonWrapper>
            <MapIcon sx={{ fontSize: '50px' }} />
            <StyledLinkButtonTextWrapper>
              <Typography fontWeight={700} variant="h3">
                VIEW MAP
              </Typography>
              <Typography fontWeight={700} variant="body1">
                Explore IPD Scoring and Analysis
              </Typography>
            </StyledLinkButtonTextWrapper>
          </StyledLinkButtonWrapper>
        </StyledLinkButton>
        <StyledLinkButton onClick={() => handleClick('/indicators')} variant="contained">
          <StyledLinkButtonWrapper>
            <InfoIcon sx={{ fontSize: '50px' }} />
            <StyledLinkButtonTextWrapper>
              <Typography fontWeight={700} variant="h3">
                IPD Indicators
              </Typography>
              <Typography fontWeight={700} variant="body1">
                Populations Identified for Equity Alayses
              </Typography>
            </StyledLinkButtonTextWrapper>
          </StyledLinkButtonWrapper>
        </StyledLinkButton>
        <StyledLinkButton variant="contained" onClick={handleDataDownloadClick}>
          <StyledLinkButtonWrapper>
            <TableChartIcon sx={{ fontSize: '50px' }} />
            <StyledLinkButtonTextWrapper>
              <Typography fontWeight={700} variant="h3">
                DATA DOWNLOAD
              </Typography>
              <Typography fontWeight={700} variant="body1">
                Access and download the data
              </Typography>
            </StyledLinkButtonTextWrapper>
          </StyledLinkButtonWrapper>
        </StyledLinkButton>
      </Box>
    </StyledCard>
  );
}

export default LandingPageNavigator;
