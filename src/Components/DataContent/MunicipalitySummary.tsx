import { SIDEBAR_WIDTH } from "../../consts";
import { useAppSelector } from "../../redux/hooks";
import { IpdTractData } from "../../types";
import { Box, Paper, Typography, styled } from "@mui/material";
import { TitleWrapper } from "./consts";

interface Props {
    tractData: IpdTractData[],
}


function MunicipalitySummary(props: Props) {
    const { tractData } = props
    const munName = useAppSelector(state => state.sidebar.selectedMunicipality)
    const coName = tractData[0].co_name
    const estimatedPop = tractData.reduce((n, { tot_pp }) => n + parseInt(tot_pp), 0)

    return (
        <TitleWrapper>
            <Typography variant="h2">
                {`${munName}, ${coName}`}
            </Typography>
            <Typography variant="body1">
                {`Number of tracts within this municipality: ${tractData.length}`}
            </Typography>
            <Typography variant="body1">
                {`Estimated Population: ${estimatedPop}`}
            </Typography>
        </TitleWrapper >

    )
}

export default MunicipalitySummary