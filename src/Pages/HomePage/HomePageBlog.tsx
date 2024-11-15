import { Typography, Grid, Link, Box, styled } from '@mui/material';
import histogramMethodUrl from '../../assets/images/histogram_method.png';
import {
  BlogPaper,
  StyledBlogContainer,
  StyledBlogWrapper,
  StyledParagraphWrapper,
  StyledSectionTitle,
} from '../consts';
import QuickSearch from './QuickSearch';
import _countyList from '../../assets/json/countyCentroids.json';
import { CentroidList } from '../../types';
import CountyButton from './CountyButton';

const countyList: CentroidList = _countyList;

export const StyledLookupContainer = styled(Box)(({ theme }) => ({
  [theme.breakpoints.down('lg')]: {
    flexDirection: 'column',
  },
  display: 'flex',
  gap: theme.spacing(2),
  alignItems: 'center',
  marginBottom: theme.spacing(2)
}));

function HomePageBlog() {
  return (
    <StyledBlogContainer>
      <StyledBlogWrapper>
        <BlogPaper id="search">
          <StyledSectionTitle variant="h3">Quick Search</StyledSectionTitle>
          <StyledParagraphWrapper>
            <StyledLookupContainer>
              <Typography variant="h4" width={190} textAlign="right">
                Municipality Lookup
              </Typography>
              <QuickSearch />
            </StyledLookupContainer>
            <StyledLookupContainer>
              <Typography variant="h4" width={190} textAlign="right">
                County Lookup
              </Typography>
              <Grid container gridTemplateColumns={'repeat(3, 1fr)'} rowSpacing={2} columnSpacing={2}>
                {Object.entries(countyList).map((county) => {
                  return (
                    <Grid item xs={4} key={county[0]}>
                      <CountyButton id={county[0]} name={county[1].name} coords={county[1].coords} />
                    </Grid>
                  );
                })}
              </Grid>
            </StyledLookupContainer>
          </StyledParagraphWrapper>
        </BlogPaper>
        <BlogPaper id="purpose">
          <StyledSectionTitle variant="h3">
            Purpose of the Indicators of Potential Disadvantage (IPD)
          </StyledSectionTitle>
          <StyledParagraphWrapper>
            <Typography variant="body1">
              This web map is intended to be a resource for DVRPC staff, partner agencies, and residents of the
              nine-county Greater Philadelphia region.
            </Typography>
            <br />
            <Typography variant="body1">
              {
                'Title VI of the Civil Rights Act states that "no person in the United States, shall, on the grounds of race, color, or national origin be excluded from participation in, be denied the benefits of, or be subjected to discrimination under any program or activity receiving federal financial assistance.” Environmental Justice is defined by the federal government as, "identifying and addressing, as appropriate, disproportionately high and adverse human health or environmental effects of its programs, policies, and activities on minority populations and low-income populations in the United States."'
              }
            </Typography>
            <br />
            <Typography variant="body1">
              Under{' '}
              <Link href="https://www.justice.gov/crt/fcs/TitleVI-Overview" target="_blank" rel="noreferrer">
                Title VI of the Civil Rights Act
              </Link>{' '}
              and the{' '}
              <Link
                href="https://www.archives.gov/files/federal-register/executive-orders/pdf/12898.pdf"
                target="_blank"
                rel="noreferrer"
              >
                Executive Order on Environmental Justice (#12898)
              </Link>
              , Metropolitan Planning Organizations (MPOs) are directed to create a method for ensuring that equity
              issues are investigated and evaluated in transportation decision-making. There is additional guidance from
              the{' '}
              <Link
                href="https://www.fhwa.dot.gov/environment/environmental_justice/equity/"
                target="_blank"
                rel="noreferrer"
              >
                Federal Highway Administration’s (FHWA) Environmental Justice recommendations (2017)
              </Link>
              ,{' '}
              <Link href="https://www.fhwa.dot.gov/civilrights/programs/tvi.cfm" target="_blank" rel="noreferrer">
                FHWA’s Title VI and Additional Nondiscrimination requirements (2017)
              </Link>
              ,{' '}
              <Link
                href="https://www.transit.dot.gov/sites/fta.dot.gov/files/docs/FTA_EJ_Circular_7.14-12_FINAL.pdf"
                target="_blank"
                rel="noreferrer"
              >
                Federal Transit Administration’s (FTA) Environmental Justice policy guidance (2012)
              </Link>
              , and{' '}
              <Link
                href="https://www.transit.dot.gov/sites/fta.dot.gov/files/docs/FTA_Title_VI_FINAL.pdf"
                target="_blank"
                rel="noreferrer"
              >
                FTA’s Title VI requirements and guidelines (2012)
              </Link>
              . The Indicators of Potential Disadvantage (IPD) analysis is used throughout DVRPC to demonstrate
              compliance with Title VI of the Civil Rights Act and support the fair treatment of population groups
              identified through Environmental Justice.
            </Typography>
          </StyledParagraphWrapper>
        </BlogPaper>
        <BlogPaper id="analysis">
          <StyledSectionTitle variant="h3">DVRPC Analysis</StyledSectionTitle>
          <StyledParagraphWrapper sx={{ paddingBottom: 1 }}>
            <Typography variant="body1">
              The IPD analysis identifies populations of interest under Title VI and EJ using U.S. Census American
              Community Survey (ACS) 2018-2022 five-year estimates data and maps these populations in each of the Census
              tracts in the region via GIS. Each population group is an “indicator” in the analysis and includes the
              following:{' '}
            </Typography>
          </StyledParagraphWrapper>
          <Grid container marginLeft={2}>
            <Grid item xs={4}>
              <ul className="indicator-list">
                <li>
                  <Typography fontSize={15} variant="body1" textAlign="left">
                    People of Color
                  </Typography>
                </li>
                <li>
                  <Typography fontSize={15} variant="body1" textAlign="left">
                    Ethnic Minority
                  </Typography>
                </li>
                <li>
                  <Typography fontSize={15} variant="body1" textAlign="left">
                    Low-Income
                  </Typography>
                </li>
              </ul>
            </Grid>
            <Grid item xs={4}>
              <ul className="indicator-list">
                <li>
                  <Typography fontSize={15} variant="body1" textAlign="left">
                    Foreign-Born
                  </Typography>
                </li>
                <li>
                  <Typography fontSize={15} variant="body1" textAlign="left">
                    Limited English Proficiency
                  </Typography>
                </li>
                <li>
                  <Typography fontSize={15} variant="body1" textAlign="left">
                    Disabled
                  </Typography>
                </li>
              </ul>
            </Grid>
            <Grid item xs={4}>
              <ul className="indicator-list">
                <li>
                  <Typography fontSize={15} variant="body1" textAlign="left">
                    Older Adults
                  </Typography>
                </li>
                <li>
                  <Typography fontSize={15} variant="body1" textAlign="left">
                    Female
                  </Typography>
                </li>
                <li>
                  <Typography fontSize={15} variant="body1" textAlign="left">
                    Youth
                  </Typography>
                </li>
              </ul>
            </Grid>
          </Grid>
        </BlogPaper>
        <BlogPaper id="methodology">
          <StyledSectionTitle variant="h3">Methodology</StyledSectionTitle>
          <StyledParagraphWrapper>
            <Typography variant="body1">
              The IPD analysis methodology generates an “IPD score”, which is used to meet the nondiscrimination
              requirements and recommendations of Title VI and EJ for DVRPC’s plans, programs, and decision-making
              processes.
            </Typography>
            <br />
            <Typography variant="body1">
              The score calculation is determined by standard deviations relative to an indicator’s regional average.
              This score classifies the concentration of the populations of interest under Title VI and EJ present in
              every census tract in the region. These population groups are represented in the nine indicators in the
              IPD analysis.
            </Typography>
            <br />
            <Typography variant="body1">
              The data for each of the indicators in the IPD analysis are split five bins: well below average (score of
              0); below average (score of 1); average (score of 2); above average (score of 3); and well above average
              (score of 4). See Figure 1 below. A summary score of all nine indicators for each Census tract (ranging
              from 0-36) is used to show regional concentrations of populations of interest under Title VI and EJ.
            </Typography>
            <br />
            <Typography variant="body1">
              Bin 2 for each indicator contains census tracts at or near (within a half standard deviation from) the
              regional average (mean) for that indicator. Bins 4, 3, 1, and 0 are then built out from the regional
              average; Bins 1 and 3 go another full standard deviation out from bin 2, and bins 0 and 4 contain any
              remaining tracts further out from 1 or 3, respectively. In cases where the regional average is so low that
              bin 1 would contain Census tracts with 0% of an indicator’s designated population, the tract with
              estimates of zero are manually assigned to bin 0, instead of bin 1.
            </Typography>
            <br />
            <Typography variant="body1">
              Bin 2 for each indicator contains census tracts at or near (within a half standard deviation from) the
              regional average (mean) for that indicator. Bins 4, 3, 1, and 0 are then built out from the regional
              average; Bins 1 and 3 go another full standard deviation out from bin 2, and bins 0 and 4 contain any
              remaining tracts further out from 1 or 3, respectively. In cases where the regional average is so low that
              bin 1 would contain Census tracts with 0% of an indicator’s designated population, the tract with
              estimates of zero are manually assigned to bin 0, instead of bin 1.
            </Typography>
          </StyledParagraphWrapper>
          <img src={histogramMethodUrl} width={400} height={300} alt="Standard Deviations and Corresponding Scores" />
        </BlogPaper>
        <BlogPaper id="disclaimer">
          <StyledSectionTitle variant="h3">Data Disclaimer</StyledSectionTitle>
          <StyledParagraphWrapper>
            <Typography variant="body1">
              This webpage is a public resource using ACS data. The Delaware Valley Regional Planning Commission (DVRPC)
              makes no warranty, representation, or guarantee as to the content, sequence, accuracy, timeliness, or
              completeness of any of the spatial data or database information provided herein. DVRPC and partner state,
              local, and other agencies shall assume no liability for errors, omissions, or inaccuracies in the
              information provided regardless of how caused; or any decision made or action taken or not taken by any
              person relying on any information or data furnished within.
            </Typography>
            <br />
            <Typography variant="body1">
              DVRPC fully complies with Title VI of the Civil Rights Act of 1964, the Civil Rights Restoration Act of
              1987, Executive Order 12898 on Environmental Justice, and related nondiscrimination mandates in all
              programs and activities. DVRPC is committed to ensuring that no person is excluded from participation in,
              or denied the benefits of, all programs and activities on the basis of race, creed color, national origin,
              age, gender, disability, sexual orientation, or income level, as protected by Title VI of the Civil Rights
              Act of 1964 and other related nondiscrimination mandates.
            </Typography>
            <br />
            <Typography variant="body1">
              DVRPC’s website,{' '}
              <Link href="dvrpc.org" target="_blank">
                www.dvrpc.org
              </Link>
              , may be translated into multiple languages. Publications and other public documents can be made available
              in alternative languages and formats, if requested. DVRPC’s public meetings are always held in
              ADA-accessible facilities, and held in transit-accessible locations whenever possible. DVRPC will work to
              accommodate all reasonable requests for translation, interpretation, accommodations or other auxiliary
              services and encourages that requests be made at least seven days prior to a public meeting. Requests can
              be made by contacting the Commission’s ADA and Title VI Compliance Officer Shoshana Akins via email at{' '}
              <Link href="mailto:public_affairs@dvrpc.org">public_affairs@dvrpc.org</Link>, calling (215) 592-1800, or
              while registering for an upcoming meeting.
            </Typography>
            <br />
            <Typography variant="body1">
              Any person who believes they have been aggrieved by an unlawful discriminatory practice by DVRPC under
              Title VI has a right to file a formal complaint. Any such complaint must be in writing and filed with
              DVRPC’s ADA and Title VI Compliance Officer Shoshana Akins and/or the appropriate state or federal agency
              within 180 days of the alleged discriminatory occurrence. Complaints that a program, service, or activity
              of DVRPC is not accessible to persons with disabilities should be directed to Shoshana Akins as well. For
              more information on DVRPC’s Title VI program or to obtain a{' '}
              <Link
                href="https://www.dvrpc.org/GetInvolved/TitleVI/pdf/TitleVIComplaintForm_English.pdf"
                target="_blank"
              >
                Title VI Complaint Form (pdf)
              </Link>
              , please visit:
              <Link href="https://www.dvrpc.org/GetInvolved/TitleVI/" target="_blank">
                www.dvrpc.org/GetInvolved/TitleVI
              </Link>
              , call (215) 592-1800, or email{' '}
              <Link href="mailto:public_affairs@dvrpc.org" target="_blank">
                public_affairs@dvrpc.org
              </Link>
              .
            </Typography>
          </StyledParagraphWrapper>
        </BlogPaper>
        <BlogPaper id="contact">
          <StyledSectionTitle variant="h3">Contact Information</StyledSectionTitle>
          <Grid container spacing={2} textAlign="left" padding={3}>
            <Grid item xs={6} textAlign="left">
              <Typography variant="body1">
                Shoshana Akins <br />
                Manager of Public Participation Planning <br />
                Office of Communications and Engagement <br />
                Phone: 215-238-2817 <br />
                Email: <Link href="mailto:sakins@dvrpc.org">sakins@dvrpc.org</Link>
              </Typography>
            </Grid>
            <Grid item xs={6} textAlign="left">
              <Typography variant="body1">
                For more information on DVRPC’s Title VI program
                <br /> or to obtain a&nbsp;
                <Link
                  href="https://www.dvrpc.org/getinvolved/titlevi/pdf/titlevicomplaintform_english.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Title VI Complaint Form
                </Link>
                <br />
                please do one of the following:
                <br />
                <span>
                  {' '}
                  Visit:&nbsp;
                  <Link href="https://www.dvrpc.org/GetInvolved/TitleVI/" target="_blank" rel="noopener noreferrer">
                    www.dvrpc.org/GetInvolved/TitleVI
                  </Link>
                  <br />
                  Call: (215) 592-1800
                  <br />
                  Email:{' '}
                  <Link href="mailto:public_affairs@dvrpc.org" target="_blank" rel="noreferrer">
                    public_affairs@dvrpc.org&nbsp;
                  </Link>
                </span>
              </Typography>
            </Grid>
          </Grid>
        </BlogPaper>
      </StyledBlogWrapper>
    </StyledBlogContainer>
  );
}

export default HomePageBlog;
