import { Box, Typography, useMediaQuery } from '@mui/material';
import theme from '../../../theme';
import { HashLink as Link } from 'react-router-hash-link';
import { ScrollableDataContent, StyledParagraphWrapper } from '../../consts';
import { useAppSelector } from '../../../redux/hooks';

function LandingContent() {
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const geography = useAppSelector((state) => state.data.sidebarFilters.selectedBoundaryType);

  return (
    <Box width="100%" height="100%" overflow={!isMobile ? 'auto' : 'none'}>
      <ScrollableDataContent>
        <Typography textAlign="center" fontStyle="italic" variant="h3">
          {`Select a ${geography} to view data`}
        </Typography>
        <StyledParagraphWrapper>
          <Typography variant="h2">Exploring the Data</Typography>
          <br />
          <Typography variant="body1">
            Change the geography to tract, municipality, or county by opening the{' '}
            <span style={{ fontWeight: 700 }}>Map Options</span> tab in the left-hand sidebar.
          </Typography>
          <br />
          <Typography variant="body1">
            By default, all indicators are combined. You can visualize a specific indicator by selecting an option under
            the <span style={{ fontWeight: 700 }}>Filters</span> tab in the left-hand sidebar.
          </Typography>
          <br />
          <Typography variant="body1">
            If you have selected a tract, you can choose to view the breakdown of indicators in the chart view or table
            view. This view can be toggled by selecting the chart or table icons in the upper right-hand corner, below
            the home button. Within the chart view, you can expand indicator charts to get more information about each
            indicator by selecting the dropdown arrow.
          </Typography>
          <br />
          <Typography>
            If you have selected a municipality or county, you can only use the table view. However, you can click the
            link to a tract within your municipality or county to view it in more detail.
          </Typography>
          <br />
          <Typography>
            To <span style={{ fontWeight: 700 }}>export</span> the data, select either the{' '}
            <span style={{ fontStyle: 'italic' }}>Export to CSV</span> or{' '}
            <span style={{ fontStyle: 'italic' }}>Print</span> buttons to export the selected data into your preferred
            format. You can only export data once a selection has been made.
          </Typography>
        </StyledParagraphWrapper>

        <StyledParagraphWrapper>
          <Typography variant="h2">Methodology</Typography>
          <br />
          <Typography variant="body1">
            The first step in conducting a Title VI compliance analysis is identifying the protected classes and
            population groups of interest using demographic data from the US Census Bureau. These population groups are
            represented by the nine indicators in the Title VI Compliance analysis: Youth, Older Adults, Female, People
            of Color, Ethnic Minority, Foreign-Born, Limited English Proficiency, People with Disabilities, and
            Low-Income. The concentrations of these populations are mapped for each census tract in the region.
          </Typography>
          <br />
          <Typography variant="body1">
            For more information on each indicator, visit the{' '}
            <Link smooth to={'/indicators'}>
              indicators page
            </Link>
            .
          </Typography>
          <br />
          <Typography variant="body1">
            Next, the Title VI Compliance score for each tract is calculated for use in DVRPC’s policies, programs, and
            processes. The Title VI Compliance score calculation is determined by standard deviations relative to an
            indicator’s regional average. This score classifies the concentration of the population groups of interest
            on a scale from “well below average” to “well above average” in every census tract in the region.
          </Typography>
          <br />
          <Typography variant="body1">
            For more information, see the{' '}
            <Link smooth to={'/#methodology'}>
              methodology section
            </Link>
            .
          </Typography>
        </StyledParagraphWrapper>

        <Typography paddingTop={2} paddingX={3} variant="body1" fontStyle="italic">
          Data Source: U.S. Census, ACS 2019-2023 5-Year Estimates. ACS data are derived from a survey and are subject
          to sampling variability.{' '}
        </Typography>
      </ScrollableDataContent>
    </Box>
  );
}

export default LandingContent;
