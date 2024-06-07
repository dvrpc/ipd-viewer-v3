import { IpdTractData } from "../../types";
import { Box, Typography, styled } from "@mui/material";

interface Props {
    tractData: IpdTractData[],
}

const TitleWrapper = styled(Box)(({ theme }) => ({
    ...theme.typography.body2,
    textAlign: 'center',
    color: theme.palette.text.secondary,
    paddingBottom: 2
}));

function CountySummary(props: Props) {
    const { tractData } = props
    const coName = tractData[0].co_name
    const estimatedPop = tractData.reduce((n, {tot_pp}) => n + parseInt(tot_pp), 0)

    return (
        <TitleWrapper>
            <Typography variant="h2">
                {`${coName} County`}
            </Typography>
            <Typography variant="body1">
                {`Number of tracts within this County: ${tractData.length}`}
            </Typography>
            <Typography variant="body1">
                {`Estimated Population: ${estimatedPop}`}
            </Typography>
        </TitleWrapper >

    )
}

export default CountySummary