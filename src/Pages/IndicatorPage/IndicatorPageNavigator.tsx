import { Typography, Link, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import MapIcon from '@mui/icons-material/Map';
import HomeIcon from '@mui/icons-material/Home';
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
  const handleClick = (url: string) => {
    navigate(url);
  };
  return (
    <StyledCard>
      <Box display="flex" marginTop={2} flexDirection="column" gap={2} marginBottom={2} paddingX={2}>
        <Typography textAlign="center" variant="h2">
          Navigate To Section
        </Typography>
        <Link variant="h3" href="#concentrations">
          Concentrations of Populations Identified for Equity Analyses
        </Link>
        <Link variant="h3" href="#racial_minority">
          Racial Minority
        </Link>
        <Link variant="h3" href="#ethnic_minority">
          Ethnic Minority
        </Link>
        <Link variant="h3" href="#low_income">
          Low Income
        </Link>
        <Link variant="h3" href="#foreign_born">
          Foreign Born
        </Link>
        <Link variant="h3" href="#lep">
          Limited English Proficiency (LEP)
        </Link>
        <Link variant="h3" href="#disabled">
          Disabled
        </Link>
        <Link variant="h3" href="#older_adults">
          Older Adults
        </Link>
        <Link variant="h3" href="#female">
          Female
        </Link>
        <Link variant="h3" href="#youth">
          Youth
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
        <StyledLinkButton onClick={() => handleClick('/')} variant="contained">
          <StyledLinkButtonWrapper>
            <HomeIcon sx={{ fontSize: '50px' }} />
            <Box display="flex" flexDirection="column">
              <Typography fontWeight={700} marginLeft={1} variant="body1">
                Home
              </Typography>
              <Typography fontWeight={700} marginLeft={1} variant="body1">
                Application Info (Placeholder)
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
