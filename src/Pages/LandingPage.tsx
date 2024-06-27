import { Box, Paper, Typography, styled, Grid, Button } from "@mui/material";
import { indicatorAbbreviationsMap } from "../consts";
import { useNavigate } from "react-router-dom";
import MapIcon from '@mui/icons-material/Map';
import TableChartIcon from '@mui/icons-material/TableChart';

const BlogPaper = styled(Paper)({
    width: 1000,
    padding: 16,
    textAlign: 'center',
});

const StyledLinkButton = styled(Button)(({ theme }) => ({
    backgroundColor: theme.palette.primary.main,
    color: 'white',
    '&:hover': {
        background: theme.palette.primary.light,
        color: 'black'
    },
    width: '100%',
    height: '80px'
}));

function LandingPage() {
    const navigate = useNavigate();


    const handleClick = () => {
        navigate('/map')
    }

    const handleDataDownloadClick = () => {
        window.open("https://dvrpc-dvrpcgis.opendata.arcgis.com/datasets/dvrpcgis::indicators-of-potential-disadvantage/about", '_blank')
    }
    return (
        <Box display='flex' alignItems='center' marginTop={2} flexDirection='column' gap={2} marginBottom={2}>
            <BlogPaper>
                <Typography variant="h2">Purpose of the Indicators of Potential Disadvantage (IPD)</Typography>
                <Box display='inline-block' textAlign='left' padding={3}>
                    <Typography variant="body1">This webmap is intended to be a resource for DVRPC staff, partner agencies,
                        and residents of the nine-county Greater Philadelphia region.</Typography>
                    <br />
                    <Typography variant="body1">{'Title VI of the Civil Rights Act states that "no person in the United States, shall, on the grounds of race, color, or national origin be excluded from participation in, be denied the benefits of, or be subjected to discrimination under any program or activity receiving federal financial assistance.” Environmental Justice is defined by the federal government as, "identifying and addressing, as appropriate, disproportionately high and adverse human health or environmental effects of its programs, policies, and activities on minority populations and low-income populations in the United States."'}</Typography>
                    <br />
                    <Typography variant="body1">Under <a href="https://www.justice.gov/crt/fcs/TitleVI-Overview" target="_blank" rel="noreferrer">Title VI of the Civil Rights Act</a>
                        and the <a href="https://www.archives.gov/files/federal-register/executive-orders/pdf/12898.pdf" target="_blank" rel="noreferrer">
                            Executive Order on Environmental Justice (#12898)</a>, Metropolitan Planning Organizations (MPOs) are directed to create a method for
                        ensuring that equity issues are investigated and evaluated in transportation decision-making. T
                        here is additional guidance from the <a href="https://www.fhwa.dot.gov/environment/environmental_justice/equity/" target="_blank" rel="noreferrer">
                            Federal Highway Administration’s (FHWA) Environmental Justice recommendations (2017)</a>,
                        <a href="https://www.fhwa.dot.gov/civilrights/programs/tvi.cfm" target="_blank" rel="noreferrer">FHWA’s Title VI and Additional Nondiscrimination requirements (2017)</a>,
                        <a href="https://www.transit.dot.gov/sites/fta.dot.gov/files/docs/FTA_EJ_Circular_7.14-12_FINAL.pdf" target="_blank" rel="noreferrer">
                            Federal Transit Administration’s (FTA) Environmental Justice policy guidance (2012)</a>, and
                        <a href="https://www.transit.dot.gov/sites/fta.dot.gov/files/docs/FTA_Title_VI_FINAL.pdf" target="_blank" rel="noreferrer">FTA’s Title VI requirements and guidelines (2012)</a>. The Indicators of Potential Disadvantage (IPD) analysis is used throughout DVRPC to demonstrate compliance with Title VI of the Civil Rights Act and support the fair treatment of population groups identified through Environmental Justice</Typography>
                </Box>
            </BlogPaper>
            <BlogPaper>
                <Typography variant="h2">DVRPC Analysis</Typography>
                <Box display='inline-block' textAlign='left' padding={3}>

                    <Typography variant="body1">The IPD analysis identifies populations of interest under Title VI and EJ using U.S. Census American Community Survey (ACS) 2018-2022 five-year estimates data and maps these populations in each of the Census tracts in the region via GIS. Each population group is an “indicator” in the analysis and includes the following: </Typography>
                </Box>
                <Grid container spacing={2}>
                    {Object.entries(indicatorAbbreviationsMap).map(([id, label]) =>
                        <Grid key={id} item xs={4}>
                            <Typography fontSize={15} variant="body1">&#x2022;{` ${label}`}</Typography>
                        </Grid>
                    )}
                </Grid>
                <Box display='flex' flexDirection='row' gap={2} paddingX={2} paddingTop={3} paddingBottom={1}>
                    <StyledLinkButton
                        onClick={handleClick}
                        variant="contained">
                        <Box display='flex' justifyContent='space-between' width='100%' paddingX={4}>
                            <MapIcon sx={{ fontSize: '50px' }} />
                            <Box display='flex' flexDirection='column'>
                                <Typography fontWeight={700} marginLeft={1} variant='body1'>VIEW MAP</Typography>
                                <Typography fontWeight={700} marginLeft={1} variant='body1'>Explore IPD Scoring and Analysis</Typography>
                            </Box>
                        </Box>

                    </StyledLinkButton>
                    <StyledLinkButton
                        variant="contained"
                        onClick={handleDataDownloadClick}
                    >

                        <Box display='flex' justifyContent='space-between' width='100%' paddingX={4}>
                            <TableChartIcon sx={{ fontSize: '50px' }} />
                            <Box display='flex' flexDirection='column'>
                                <Typography fontWeight={700} marginLeft={1} variant='body1'>DATA DOWNLOAD</Typography>
                                <Typography fontWeight={700} marginLeft={1} variant='body1'>Access and download the data</Typography>
                            </Box>
                        </Box>
                    </StyledLinkButton>
                </Box>
            </BlogPaper>
            <BlogPaper>
                <Typography variant="h2">Equity Guidelines from Federal Agencies</Typography>
                <Box display='inline-block' textAlign='left' padding={3}>
                    <Typography variant="body1"><span style={{ fontWeight: 'bold' }}>
                        Use this resource as a foundational start to identify populations for your equity analyses.</span>
                        For more guidance on how to conduct an equity analysis using this data, please see&nbsp;
                        <a href="https://www.fhwa.dot.gov/environment/environmental_justice/equity/" target="_blank" rel="noreferrer">Federal Highway Administration’s (FHWA) Environmental Justice recommendations (2017)</a>,&nbsp;
                        <a href="https://www.fhwa.dot.gov/civilrights/programs/tvi.cfm" target="_blank" rel="noreferrer">FHWA’s Title VI and Additional Nondiscrimination requirements (2017)</a>,&nbsp;
                        <a href="https://www.transit.dot.gov/sites/fta.dot.gov/files/docs/FTA_EJ_Circular_7.14-12_FINAL.pdf" target="_blank" rel="noreferrer">Federal Transit Administration’s (FTA) Environmental Justice policy guidance (2012)</a>, and&nbsp;
                        <a href="https://www.transit.dot.gov/sites/fta.dot.gov/files/docs/FTA_Title_VI_FINAL.pdf" target="_blank" rel="noreferrer">FTA’s Title VI requirements and guidelines (2012).</a>

                    </Typography>
                    <br />
                    <Typography variant="body1">For additional information on the Commission’s Title VI and EJ activities, visit DVRPC’s website:&nbsp;
                        <a href="https://www.dvrpc.org/GetInvolved/TitleVI/" target="_blank" rel="noreferrer">Title VI and Environmental Justice.</a>
                    </Typography>
                </Box>
            </BlogPaper>
        </Box>
    )
}

export default LandingPage;