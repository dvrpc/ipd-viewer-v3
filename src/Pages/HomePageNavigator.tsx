import { Card, Typography, styled, Link, Box, Button } from "@mui/material";
import { HEADER_HEIGHT } from "../consts";
import { useNavigate } from "react-router-dom";
import MapIcon from '@mui/icons-material/Map';

import TableChartIcon from '@mui/icons-material/TableChart';
const StyledCard = styled(Card)(({
    position: 'fixed',
    top: HEADER_HEIGHT,
    height: `calc(100% - ${HEADER_HEIGHT}px)`,
    width: 400
}));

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

function LandingPageNavigator() {
    const navigate = useNavigate();


    const handleDataDownloadClick = () => {
        window.open("https://dvrpc-dvrpcgis.opendata.arcgis.com/datasets/dvrpcgis::indicators-of-potential-disadvantage/about", '_blank')
    }
    const handleClick = () => {
        navigate('/map')
    }
    return (
        <StyledCard>
            <Box display='flex' marginTop={2} flexDirection='column' gap={2} marginBottom={2} paddingX={2}>
                <Typography textAlign='center' variant="h2">Navigate To Section</Typography>
                <Link variant="h3" href="#">Purpose of the Indicators of Potential Disadvantage (IPD)</Link>
                <Link variant="h3" href="#analysis">DVRPC Analysis</Link>
                <Link variant="h3" href="#guidelines">Equity Guidelines from Federal Agencies</Link>
                <Link variant="h3" href="#methodology">Methodology</Link>
                <Link variant="h3" href="#disclaimer">Data Disclaimer</Link>
                <Link variant="h3" href="#contact">Contact</Link>

            </Box>
            <Box display='flex' flexDirection='column' gap={2} paddingX={2} paddingTop={2}>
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
        </StyledCard>
    )
}

export default LandingPageNavigator;