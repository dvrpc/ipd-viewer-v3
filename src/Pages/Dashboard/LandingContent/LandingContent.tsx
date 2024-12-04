import { Box, Link, Typography, useMediaQuery } from '@mui/material';
import { BASE_URL } from '../../../consts';
import theme from '../../../theme';

function LandingContent() {
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Box width="100%" height="100%" overflow={!isMobile ? 'auto' : 'none'}>
      <Box display="flex" marginTop={4} flexDirection="column" gap={2} paddingX={4} overflow="auto" bgcolor="white">
        <Typography textAlign="center" fontStyle="italic" variant="h3">
          Select a tract to view data
        </Typography>
        <br />
        <Typography textAlign="center" variant="h2">
          Methodology
        </Typography>

        <Typography variant="body1">
          The first step in conducting an equity analysis is identifying the protected classes and population groups of
          interest using demographic data from the US Census Bureau. These population groups are represented by the nine
          indicators in the IPD analysis: Youth, Older Adults, Female, People of Color, Ethnic Minority, Foreign-Born,
          Limited English Proficiency, Disabled, and Low-Income. The concentrations of these populations are mapped for
          each census tract in the region.
        </Typography>
        <Typography variant="body1">
          Next, the IPD score for each tract is calculated for use in DVRPC’s policies, programs, and processes. The IPD
          score calculation is determined by standard deviations relative to an indicator’s regional average. This score
          classifies the concentration of the population groups of interest on a scale from “well below average” to
          “well above average” in every census tract in the region.
        </Typography>
        <Typography variant="body1">
          For more information, see the <Link href={BASE_URL + '#methodology'}>Methodology section</Link>.
        </Typography>
      </Box>
    </Box>
  );
}

export default LandingContent;
