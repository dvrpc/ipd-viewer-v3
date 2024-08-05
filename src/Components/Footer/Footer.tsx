import { Box, Link, Typography } from "@mui/material";
import DVRPC from "../../assets/images/dvrpc.svg";
import Facebook from "../../assets/images/facebook.svg";
import Instagram from "../../assets/images/instagram.svg";
import Linkedin from "../../assets/images/linkedin.svg";
import Twitter from "../../assets/images/twitter.svg";
import Youtube from "../../assets/images/youtube.svg";
import theme from "../../theme";

function Footer() {
    return (
        <Box bgcolor={theme.palette.secondary.main} width={'100%'} marginTop={8} display='flex' alignItems='center' justifyContent='center' gap={4} height={256}>
            <Box>
                <Link href="https://www.dvrpc.org" target="_blank">
                    <img
                        src={DVRPC}
                        alt="dvrpc logo"
                        height='96px'
                    />
                </Link>
            </Box>
            <Box borderLeft='1px solid white' color='white' paddingLeft={4} fontSize='16px' display='flex' flexDirection='column' gap='2px'>
                <Typography variant="body2">190 N Independence Mall West</Typography>
                <Typography variant="body2">8th Floor</Typography>
                <Typography variant="body2">Philadelphia PA 19106-1520</Typography>
                <Typography variant="body2">215.592.1800</Typography>
                <Link href="https://www.dvrpc.org" target="_blank" className="underline" color={"#fff"}>
                    www.dvrpc.org
                </Link>
                <Box>
                    <Typography variant="body2">Connect With Us!</Typography>
                    <Box display='flex' gap={1} marginTop='4px'>
                        <Link
                            key="facebook"
                            href="https://www.facebook.com/DVRPC"
                            target="_blank"
                            className="!pl-0 md:!pl-2"
                        >
                            <img src={Facebook} alt="facebook logo" className="h-4 w-4" height='16px' />
                        </Link>
                        <Link
                            key="twitter"
                            href="https://www.twitter.com/DVRPC"
                            target="_blank"
                        >
                            <img src={Twitter} alt="twitter logo" className="h-4 w-4" height='16px' />
                        </Link>
                        <Link
                            key="instagram"
                            href="https://www.instagram.com/dvrpc/"
                            target="_blank"
                        >
                            <img
                                src={Instagram}
                                alt="instagram logo"
                                className="h-4 w-4"
                                height='16px'
                            />
                        </Link>
                        <Link
                            key="linkedin"
                            href="http://www.linkedin.com/company/delaware-valley-regional-planning-commission"
                            target="_blank"
                        >
                            <img src={Linkedin} alt="linkedin logo" className="h-4 w-4" height='16px' />
                        </Link>
                        <Link
                            key="youtube"
                            href="https://www.youtube.com/channel/UCEU8UI5_iGkVypHP93b5jLA"
                            target="_blank"
                        >
                            <img src={Youtube} alt="youtube logo" className="h-4 w-4" height='16px' />
                        </Link>
                    </Box>
                </Box>
            </Box>
        </Box >

    )
}

export default Footer;