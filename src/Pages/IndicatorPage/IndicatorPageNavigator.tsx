import { Typography, Link, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import MapIcon from '@mui/icons-material/Map';
import HomeIcon from '@mui/icons-material/Home';
import TableChartIcon from '@mui/icons-material/TableChart';
import { StyledBlogNavigator } from '../consts';
import LinkButton from '../../Components/LinkButton';

function LandingPageNavigator() {
  const navigate = useNavigate();

  const handleDataDownloadClick = () => {
    window.open('https://catalog.dvrpc.org/dataset/2023-tract-level-indicators-of-potential-disadvantage-1', '_blank');
  };
  const handleClick = (url: string) => {
    navigate(url);
  };
  return (
    <StyledBlogNavigator>
      <Box display="flex" marginTop={2} flexDirection="column" gap={1.5} paddingX={2}>
        <Typography variant="h2">Title VI Compliance Indicators</Typography>
        <Link variant="h3" href="#concentrations">
          Concentrations of Populations Identified for Title VI Compliance Analysis
        </Link>

        <Link variant="h3" href="#ethnic_minority">
          Ethnic Minority
        </Link>
        <Link variant="h3" href="#female">
          Female
        </Link>
        <Link variant="h3" href="#foreign_born">
          Foreign Born
        </Link>
        <Link variant="h3" href="#lep">
          Limited English Proficiency (LEP)
        </Link>
        <Link variant="h3" href="#low_income">
          Low Income
        </Link>
        <Link variant="h3" href="#older_adults">
          Older Adults
        </Link>
        <Link variant="h3" href="#disabled">
          People with Disabilities
        </Link>
        <Link variant="h3" href="#poc">
          People of Color
        </Link>
        <Link variant="h3" href="#youth">
          Youth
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
          Icon={HomeIcon}
          handleClick={() => handleClick('/')}
          title="Home"
          description="Application Context"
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
