import { Typography, Link, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import MapIcon from '@mui/icons-material/Map';
import InfoIcon from '@mui/icons-material/Info';
import TableChartIcon from '@mui/icons-material/TableChart';
import { StyledBlogNavigator } from '../consts';
import LinkButton from '../../Components/LinkButton';

function LandingPageNavigator() {
  const navigate = useNavigate();

  const handleDataDownloadClick = () => {
    window.open('https://catalog.dvrpc.org/dataset/2023-tract-level-indicators-of-potential-disadvantage-1', '_blank');
  };
  const handleClick = (route: string) => {
    navigate(route);
  };

  return (
    <StyledBlogNavigator>
      <Box display="flex" marginTop={2} flexDirection="column" gap={1.5} paddingX={2} overflow={'auto'}>
        <Typography variant="h2">Home</Typography>
        <Link variant="body2" href="#">
          Purpose of Title VI Compliance Tool
        </Link>
        <Link variant="body2" href="#analysis">
          DVRPC Analysis
        </Link>
        <Link variant="body2" href="#methodology">
          Methodology
        </Link>
        <Link variant="body2" href="#lep">
          Limited English Proficiency (LEP) Threshold Map
        </Link>
        <Link variant="body2" href="#disclaimer">
          Data Disclaimer
        </Link>
        <Link variant="body2" href="#contact">
          Contact
        </Link>
      </Box>
      <Box display="flex" flexDirection="column" gap={2} paddingX={2} paddingTop={2}>
        <LinkButton
          Icon={MapIcon}
          handleClick={() => handleClick('/map')}
          title="VIEW TITLE VI MAP"
          description="Explore Scoring and Analysis"
        />
        <LinkButton
          Icon={MapIcon}
          handleClick={() => handleClick('/lep')}
          title="VIEW LEP MAP"
          description="Explore LEP Threshold Map"
        />
        <LinkButton
          Icon={InfoIcon}
          handleClick={() => handleClick('/indicators')}
          title="Title VI Indicators"
          description="Populations Identified for Title VI Compliance Analysis"
        />
        <LinkButton
          Icon={TableChartIcon}
          handleClick={handleDataDownloadClick}
          title="DATA DOWNLOAD"
          description="Access and download the data"
        />
      </Box>
    </StyledBlogNavigator>
  );
}

export default LandingPageNavigator;
