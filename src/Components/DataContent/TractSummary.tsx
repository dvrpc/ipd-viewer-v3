import { IpdTractData } from "../../types";
import { Box, Paper, Typography, styled } from "@mui/material";

interface Props {
    tractData: IpdTractData,
}

const TitleWrapper = styled(Box)(({ theme }) => ({
    ...theme.typography.body2,
    textAlign: 'center',
    color: theme.palette.text.secondary,
    paddingBottom: 2
}));

function TractSummary(props: Props) {
    const { tractData } = props


    const municipalityList = [tractData.mun1]
    if (tractData.mun2 !== " ") municipalityList.push(tractData.mun2)
    if (tractData.mun2 !== " ") municipalityList.push(tractData.mun2)

    return (
        <TitleWrapper>
            <h2>
                {`Census Tract ID: ${tractData.tractce}`}
            </h2>
            <span>
                {`${municipalityList.length > 1 ? 'Municipalities' : 'Municipality'} Containing This Tract`}
            </span>
            <br />
            <span style={{ 'fontWeight': 'bold' }}>
                {municipalityList.join(", ")}
            </span>
        </TitleWrapper>
    )
}

export default TractSummary