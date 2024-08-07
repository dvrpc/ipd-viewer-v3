import { Typography, Link, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import MapIcon from '@mui/icons-material/Map';
import InfoIcon from '@mui/icons-material/Info';
import TableChartIcon from '@mui/icons-material/TableChart';
import { StyledCard } from '../consts';
import LinkButton from '../LinkButton';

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
  const full = false;

  return (
    <StyledCard>
      <Box display="flex" marginTop={2} flexDirection="column" gap={1.5} paddingX={2} overflow={'auto'}>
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
      <Box display="flex" flexDirection='column' gap={2} paddingX={2} paddingTop={2}>
        <LinkButton
          Icon={MapIcon}
          handleClick={() => handleClick('/map')}
          title='VIEW MAP'
          description='Explore IPD Scoring and Analysis'
        />
        <LinkButton
          Icon={InfoIcon}
          handleClick={() => handleClick('/indicators')}
          title='IPD Indicators'
          description='Populations Identified for Equity Analyses'
        />
        <LinkButton
          Icon={TableChartIcon}
          handleClick={handleDataDownloadClick}
          title='DATA DOWNLOAD'
          description='Access and download the data'
        />
      </Box>
    </StyledCard>
  );
}

export default LandingPageNavigator;
