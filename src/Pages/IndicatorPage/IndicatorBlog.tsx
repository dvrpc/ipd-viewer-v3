import { Box, Link, Typography, styled } from '@mui/material';
import {
  BlogPaper,
  StyledBlogContainer,
  StyledBlogWrapper,
  StyledParagraphWrapper,
  StyledSectionTitle,
} from '../consts';
import indicator_grouping_explanation_url from '../../assets/images/indicator_grouping_explanation.png';
import PopulationGroupRegularatoryGuidanceTable from './PopulationGroupRegulatoryGuidanceTable';
import IndicatorCountyMeansTable from './IndicatorCountyMeansTable';
import EJ from '../../assets/images/EJ.svg';
import VI from '../../assets/images/VI.svg';
import Additional from '../../assets/images/Additional.svg';

const CIRCLE_RADIUS = 12;

const ejIcon = <img src={EJ} alt='environmental justice icon' height={CIRCLE_RADIUS * 2} />
const title6Icon = <img src={VI} alt='environmental justice icon' height={CIRCLE_RADIUS * 2} />
const additionalIcon = <img src={Additional} alt='additional icon' height={CIRCLE_RADIUS * 2} />
const StyledTableWrapper = styled(Box)(({ theme }) => ({
  width: '80%',
  margin: 'auto',
  marginTop: theme.spacing(2),
}));

const StyledIconWrapper = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: theme.spacing(2),
  right: theme.spacing(2),
  display: 'flex',
  gap: theme.spacing(1)
}));


function IndicatorBlog() {
  return (
    <StyledBlogContainer>
      <StyledBlogWrapper>
        <BlogPaper id="concentrations">
          <StyledSectionTitle variant="h3">
            Concentrations of Populations Identified for Equity Analyses
          </StyledSectionTitle>
          <StyledParagraphWrapper>
            <Typography variant="body1">
              The IPD analysis identifies populations of interest under Title VI and EJ using U.S. Census American
              Community Survey (ACS) 2018-2022 five-year estimates data and maps these populations in each of the Census
              tracts in the region via GIS. Each population group is an “indicator” in the analysis and information
              about those “indicators“ can be found below:
            </Typography>
          </StyledParagraphWrapper>

          <Box marginTop={2}>
            <img src={indicator_grouping_explanation_url} width="70%" alt="ipd score legend" />
          </Box>
          <Box marginTop={4} paddingX={4}>
            <PopulationGroupRegularatoryGuidanceTable />
          </Box>
          <StyledParagraphWrapper>
            <Typography variant="body1">
              <Link href="https://www.justice.gov/crt/fcs/TitleVI-Overview" target="_blank" rel="noreferrer">
                Title VI of the Civil Rights Act
              </Link>
              ,&nbsp;
              <Link
                href="https://www.archives.gov/files/federal-register/executive-orders/pdf/12898.pdf"
                target="_blank"
                rel="noreferrer"
              >
                Executive Order on Environmental Justice (#12898)
              </Link>
              ,&nbsp;
              <Link
                href="https://www.fhwa.dot.gov/environment/environmental_justice/equity/"
                target="_blank"
                rel="noreferrer"
              >
                Federal Highway Administration&rsquo;s (FHWA) Environmental Justice recommendations (2017)
              </Link>
              ,&nbsp;
              <Link href="https://www.fhwa.dot.gov/civilrights/programs/tvi.cfm" target="_blank" rel="noreferrer">
                FHWA&rsquo;s Title VI and Additional Nondiscrimination requirements (2017)
              </Link>
              ,&nbsp;
              <Link
                href="https://www.transit.dot.gov/sites/fta.dot.gov/files/docs/FTA_EJ_Circular_7.14-12_FINAL.pdf"
                target="_blank"
                rel="noreferrer"
              >
                Federal Transit Administration&rsquo;s (FTA) Environmental Justice policy guidance (2012)
              </Link>
              , and&nbsp;
              <Link
                href="https://www.transit.dot.gov/sites/fta.dot.gov/files/docs/FTA_Title_VI_FINAL.pdf"
                target="_blank"
                rel="noreferrer"
              >
                FTA&rsquo;s Title VI requirements and guidelines (2012)
              </Link>
              .
            </Typography>
          </StyledParagraphWrapper>
        </BlogPaper>
        <BlogPaper id="racial_minority">
          <StyledSectionTitle variant="h3">Racial Minority</StyledSectionTitle>
          <StyledIconWrapper>
            {ejIcon} {title6Icon}
          </StyledIconWrapper>
          <StyledParagraphWrapper>
            <Typography variant="body1">
              The Racial Minority indicator addresses the populations included in{' '}
              <Link href="https://www.justice.gov/crt/fcs/TitleVI-Overview" target="_blank" rel="noreferrer">
                Title VI of the Civil Rights Act
              </Link>
              ,{' '}
              <Link href="https://www.fhwa.dot.gov/civilrights/programs/tvi.cfm" target="_blank" rel="noreferrer">
                FHWA’s Title VI and Additional Nondiscrimination Requirements
              </Link>
              , and{' '}
              <Link
                href="https://www.transit.dot.gov/sites/fta.dot.gov/files/docs/FTA_Title_VI_FINAL.pdf"
                target="_blank"
                rel="noreferrer"
              >
                FTA’s Title VI requirements and guidelines
              </Link>
              , all of which prohibit discrimination of persons in the United States based on race.
            </Typography>
            <br />
            <Typography variant="body1">
              This indicator uses{' '}
              <Link
                href="https://www.census.gov/acs/www/about/why-we-ask-each-question/race/"
                target="_blank"
                rel="noreferrer"
              >
                race data from the ACS
              </Link>{' '}
              and includes all persons in the region who identified themselves as one or more of the following races in
              their Census form: Black or African American, American Indian, Alaskan Native, Asian Indian, Japanese,
              Native Hawaiian, Chinese, Korean, Guamanian or Chamorro, Filipino, Vietnamese, Samoan, Other Asian, and/or
              Other Pacific Islander. For more information on why the Census collects this data, check out their topic
              page on race{' '}
              <Link
                href="https://www.census.gov/acs/www/about/why-we-ask-each-question/race/"
                target="_blank"
                rel="noreferrer"
              >
                here
              </Link>
              .
            </Typography>
            <StyledTableWrapper>
              <IndicatorCountyMeansTable field="rm_pct" />
            </StyledTableWrapper>
          </StyledParagraphWrapper>
        </BlogPaper>
        <BlogPaper id="ethnic_minority">
          <StyledSectionTitle variant="h3">Ethnic Minority</StyledSectionTitle>
          <StyledIconWrapper>
            {ejIcon} {title6Icon}
          </StyledIconWrapper>
          <StyledParagraphWrapper>
            <Typography variant="body1">
              The Ethnic Minority indicator addresses the populations included in{' '}
              <Link href="https://www.justice.gov/crt/fcs/TitleVI-Overview" target="_blank" rel="noreferrer">
                Title VI of the Civil Rights Act
              </Link>
              ,{' '}
              <Link href="https://www.fhwa.dot.gov/civilrights/programs/tvi.cfm" target="_blank" rel="noreferrer">
                FHWA’s Title VI and Additional Nondiscrimination Requirements
              </Link>
              , and{' '}
              <Link
                href="https://www.transit.dot.gov/sites/fta.dot.gov/files/docs/FTA_Title_VI_FINAL.pdf"
                target="_blank"
                rel="noreferrer"
              >
                FTA’s Title VI requirements and guidelines
              </Link>
              , and the recommendation to consider minority under the{' '}
              <Link
                href="https://www.archives.gov/files/federal-register/executive-orders/pdf/12898.pdf"
                target="_blank"
                rel="noreferrer"
              >
                Executive Order on Environmental Justice
              </Link>
              .
            </Typography>
            <br />
            <Typography variant="body1">
              This indicator uses{' '}
              <Link
                href="https://www.census.gov/acs/www/about/why-we-ask-each-question/ethnicity/"
                target="_blank"
                rel="noreferrer"
              >
                ethnicity data from the ACS
              </Link>{' '}
              and includes all persons in the region who identified themselves as being of Hispanic, Latino, Spanish,
              Mexican, Chicano, Cuban, Puerto Rican, or Other Hispanic origin. For more information on why the Census
              collects this data, check out their topic page on Hispanic or Latino Origin{' '}
              <Link
                href="https://www.census.gov/acs/www/about/why-we-ask-each-question/ethnicity/"
                target="_blank"
                rel="noreferrer"
              >
                here
              </Link>
              .
            </Typography>
            <StyledTableWrapper>
              <IndicatorCountyMeansTable field="em_pct" />
            </StyledTableWrapper>
          </StyledParagraphWrapper>
        </BlogPaper>
        <BlogPaper id="low_income">
          <StyledSectionTitle variant="h3">Low Income</StyledSectionTitle>
          <StyledIconWrapper>
            {ejIcon}
          </StyledIconWrapper>
          <StyledParagraphWrapper>
            <Typography variant="body1">
              The Low-Income indicator addresses the populations included in{' '}
              <Link
                href="https://www.archives.gov/files/federal-register/executive-orders/pdf/12898.pdf"
                target="_blank"
                rel="noreferrer"
              >
                Executive Order on Environmental Justice
              </Link>
              ,{' '}
              <Link
                href="https://www.fhwa.dot.gov/environment/environmental_justice/equity/"
                target="_blank"
                rel="noreferrer"
              >
                FHWA Environmental Justice recommendations
              </Link>
              , and{' '}
              <Link
                href="https://www.transit.dot.gov/sites/fta.dot.gov/files/docs/FTA_EJ_Circular_7.14-12_FINAL.pdf"
                target="_blank"
                rel="noreferrer"
              >
                FTA’s Environmental Justice policy guidance
              </Link>
              , all of which encourage agencies to consider their impact on low-income persons.
            </Typography>
            <br />
            <Typography variant="body1">
              This indicator uses{' '}
              <Link
                href="https://www.census.gov/acs/www/about/why-we-ask-each-question/income/"
                target="_blank"
                rel="noreferrer"
              >
                income data from the ACS
              </Link>{' '}
              and includes all persons in the region who have a household income below 200% of the national poverty
              level. For more information on why the Census collects this data, check out their topic page on income{' '}
              <Link
                href="https://www.census.gov/acs/www/about/why-we-ask-each-question/income/"
                target="_blank"
                rel="noreferrer"
              >
                here
              </Link>
              .
            </Typography>
            <StyledTableWrapper>
              <IndicatorCountyMeansTable field="li_pct" />
            </StyledTableWrapper>
          </StyledParagraphWrapper>
        </BlogPaper>
        <BlogPaper id="foreign_born">
          <StyledSectionTitle variant="h3">Foreign-Born</StyledSectionTitle>
          <StyledIconWrapper>
            {title6Icon}
          </StyledIconWrapper>
          <StyledParagraphWrapper>
            <Typography variant="body1">
              The foreign-born indicator addresses the populations included in{' '}
              <Link href="https://www.justice.gov/crt/fcs/TitleVI-Overview" target="_blank" rel="noreferrer">
                Title VI of the Civil Rights Act
              </Link>
              ,{' '}
              <Link href="https://www.fhwa.dot.gov/civilrights/programs/tvi.cfm" target="_blank" rel="noreferrer">
                FHWA’s Title VI and Additional Nondiscrimination Requirements
              </Link>
              , and{' '}
              <Link
                href="https://www.transit.dot.gov/sites/fta.dot.gov/files/docs/FTA_Title_VI_FINAL.pdf"
                target="_blank"
                rel="noreferrer"
              >
                FTA’s Title VI requirements and guidelines
              </Link>
              , all of which prohibit discrimination of persons in the United States based on national origin.
            </Typography>
            <br />
            <Typography variant="body1">
              This indicator uses{' '}
              <Link
                href="https://www.census.gov/acs/www/about/why-we-ask-each-question/citizenship/"
                target="_blank"
                rel="noreferrer"
              >
                national origin data from the ACS
              </Link>{' '}
              and includes all persons in the region who indicated they were born outside of the United States in their
              Census form. For more information on why the Census collects this data, check out their topic page on
              place of birth, citizenship, and year of entry{' '}
              <Link
                href="https://www.census.gov/acs/www/about/why-we-ask-each-question/citizenship/"
                target="_blank"
                rel="noreferrer"
              >
                here
              </Link>
              .
            </Typography>
            <StyledTableWrapper>
              <IndicatorCountyMeansTable field="fb_pct" />
            </StyledTableWrapper>
          </StyledParagraphWrapper>
        </BlogPaper>
        <BlogPaper id="lep">
          <StyledSectionTitle variant="h3">Limited English Proficiency (LEP)</StyledSectionTitle>
          <StyledIconWrapper>
            {additionalIcon}
          </StyledIconWrapper>
          <StyledParagraphWrapper>
            <Typography variant="body1">
              The Limited English Proficiency indicator addresses the populations included in{' '}
              <Link href="https://www.justice.gov/crt/fcs/TitleVI-Overview" target="_blank" rel="noreferrer">
                Title VI of the Civil Rights Act
              </Link>
              ,{' '}
              <Link
                href="https://www.gpo.gov/fdsys/pkg/FR-2000-08-16/pdf/00-20938.pdf"
                target="_blank"
                rel="noreferrer"
              >
                Executive Order 13166, “Improving Access to Services for Persons with Limited English Proficiency“
              </Link>
              ,{' '}
              <Link href="https://www.fhwa.dot.gov/civilrights/programs/tvi.cfm" target="_blank" rel="noreferrer">
                FHWA’s Title VI and Additional Nondiscrimination Requirements
              </Link>
              , and{' '}
              <Link
                href="https://www.transit.dot.gov/sites/fta.dot.gov/files/docs/FTA_Title_VI_FINAL.pdf"
                target="_blank"
                rel="noreferrer"
              >
                FTA’s Title VI requirements and guidelines
              </Link>
              , all of which prohibit discrimination of persons in the United States based on race and national origin.
            </Typography>
            <br />
            <Typography variant="body1">
              This indicator uses{' '}
              <Link
                href="https://www.census.gov/acs/www/about/why-we-ask-each-question/language/"
                target="_blank"
                rel="noreferrer"
              >
                language data from the ACS
              </Link>{' '}
              and includes all persons in the region who indicated they speak English less than “very well”. For more
              information on why the Census collects this data, check out their topic page on language spoken at home{' '}
              <Link
                href="https://www.census.gov/acs/www/about/why-we-ask-each-question/language/"
                target="_blank"
                rel="noreferrer"
              >
                here
              </Link>
              .
            </Typography>
            <StyledTableWrapper>
              <IndicatorCountyMeansTable field="le_pct" />
            </StyledTableWrapper>
          </StyledParagraphWrapper>
        </BlogPaper>
        <BlogPaper id="disabled">
          <StyledSectionTitle variant="h3">Disabled</StyledSectionTitle>
          <StyledIconWrapper>
            {additionalIcon}
          </StyledIconWrapper>
          <StyledParagraphWrapper>
            <Typography variant="body1">
              The Disabled indicator addresses the populations included in{' '}
              <Link href="https://www.fhwa.dot.gov/civilrights/programs/tvi.cfm" target="_blank" rel="noreferrer">
                FHWA’s Title VI and Additional Nondiscrimination Requirements under Section 504 of the Rehabilitation
                Act of 1973 and Americans With Disabilities Act of 1990
              </Link>
              , which protects persons with a disability against discrimination.
            </Typography>
            <br />
            <Typography variant="body1">
              This indicator uses{' '}
              <Link
                href="https://www.census.gov/acs/www/about/why-we-ask-each-question/disability/"
                target="_blank"
                rel="noreferrer"
              >
                disability data from the ACS
              </Link>{' '}
              and includes all persons in the region who indicated they experience one or more physical and/or mental
              disabilities. For more information on why the Census collects this data, check out their topic page on
              disability{' '}
              <Link
                href="https://www.census.gov/acs/www/about/why-we-ask-each-question/disability/"
                target="_blank"
                rel="noreferrer"
              >
                here
              </Link>
              .
            </Typography>
            <StyledTableWrapper>
              <IndicatorCountyMeansTable field="d_pct" />
            </StyledTableWrapper>
          </StyledParagraphWrapper>
        </BlogPaper>
        <BlogPaper id="older_adults">
          <StyledSectionTitle variant="h3">Older Adults</StyledSectionTitle>
          <StyledIconWrapper>
            {additionalIcon}
          </StyledIconWrapper>
          <StyledParagraphWrapper>
            <Typography variant="body1">
              The Older Adults indicator addresses the populations included in{' '}
              <Link href="https://www.fhwa.dot.gov/civilrights/programs/tvi.cfm" target="_blank" rel="noreferrer">
                FHWA’s Additional Nondiscrimination Requirement
              </Link>{' '}
              under the Age Discrimination Act of 1975 and{' '}
              <Link
                href="https://www.fhwa.dot.gov/environment/environmental_justice/equity/"
                target="_blank"
                rel="noreferrer"
              >
                FHWA Environmental Justice recommendations
              </Link>{' '}
              to not discriminate based on age.
            </Typography>
            <br />
            <Typography variant="body1">
              This indicator uses age data from the ACS and includes all persons in the region 65 years and older. For
              more information on why the Census collects this data, check out their topic page on age and date of birth{' '}
              <Link
                href="https://www.census.gov/acs/www/about/why-we-ask-each-question/age/"
                target="_blank"
                rel="noreferrer"
              >
                here
              </Link>
              .
            </Typography>
            <StyledTableWrapper>
              <IndicatorCountyMeansTable field="oa_pct" />
            </StyledTableWrapper>
          </StyledParagraphWrapper>
        </BlogPaper>
        <BlogPaper id="female">
          <StyledSectionTitle variant="h3">Female</StyledSectionTitle>
          <StyledIconWrapper>
            {additionalIcon}
          </StyledIconWrapper>
          <StyledParagraphWrapper>
            <Typography variant="body1">
              The Female indicator addresses{' '}
              <Link
                href="https://www.fhwa.dot.gov/legsregs/directives/fapg/cfr0200.htm"
                target="_blank"
                rel="noreferrer"
              >
                FHWA’s Additional Nondiscrimination Requirement
              </Link>{' '}
              under Section 162 (a) of the Federal-Aid Highway Act of 1973 (23 USC 324) that no person shall be subject
              to discrimination on the basis of sex under any program or activity receiving Federal assistance. This
              additional Nondiscrimination Requirement is connected to Title IX of the Civil Rights Act, which
              designates women as a protected class.
            </Typography>
            <br />
            <Typography variant="body1">
              This indicator uses{' '}
              <Link
                href="https://www.census.gov/acs/www/about/why-we-ask-each-question/sex/"
                target="_blank"
                rel="noreferrer"
              >
                sex data from the ACS
              </Link>{' '}
              and captures the Census Bureau’s estimate of all persons identifying as female when given the choice of
              male or female on the survey form. For more information on why the Census collects this data, check out
              their topic page on sex{' '}
              <Link
                href="https://www.census.gov/acs/www/about/why-we-ask-each-question/sex/"
                target="_blank"
                rel="noreferrer"
              >
                here
              </Link>
              .
            </Typography>
            <StyledTableWrapper>
              <IndicatorCountyMeansTable field="f_pct" />
            </StyledTableWrapper>
          </StyledParagraphWrapper>
        </BlogPaper>
        <BlogPaper id="youth">
          <StyledSectionTitle variant="h3">Youth</StyledSectionTitle>
          <StyledIconWrapper>
            {additionalIcon}
          </StyledIconWrapper>
          <StyledParagraphWrapper>
            <Typography variant="body1">
              The Youth indicator addresses{' '}
              <Link
                href="https://www.fhwa.dot.gov/environment/environmental_justice/equity/"
                target="_blank"
                rel="noreferrer"
              >
                FHWA’s EJ recommendation
              </Link>{' '}
              to include children as a “traditionally underserved” population group when conducting equity analyses and{' '}
              <Link href="https://www.fhwa.dot.gov/civilrights/programs/tvi.cfm" target="_blank" rel="noreferrer">
                FHWA’s Additional Nondiscrimination Requirement
              </Link>{' '}
              under the Age Discrimination Act of 1975 to not discriminate based on age.
            </Typography>
            <br />
            <Typography variant="body1">
              This indicator uses age data from the ACS and includes all persons in the region under 18 years old. For
              more information on why the Census collects this data, check out their topic page on age and date of birth{' '}
              <Link
                href="https://www.census.gov/acs/www/about/why-we-ask-each-question/age/"
                target="_blank"
                rel="noreferrer"
              >
                here
              </Link>
              .
            </Typography>
            <StyledTableWrapper>
              <IndicatorCountyMeansTable field="y_pct" />
            </StyledTableWrapper>
          </StyledParagraphWrapper>
        </BlogPaper>
      </StyledBlogWrapper>
    </StyledBlogContainer>
  );
}

export default IndicatorBlog;
