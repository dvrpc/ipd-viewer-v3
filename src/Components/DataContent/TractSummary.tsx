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
    if (tractData.mun3 !== " ") municipalityList.push(tractData.mun3)

    return (
        <TitleWrapper>
            <Typography variant="h2">
                {'Census Tract: '}
                <a
                    href={`https://data.census.gov/cedsci/table?g=1400000US${tractData.geoid20}&hidePreview=true&tid=ACSDP5Y2022.DP05&table=DP05`}
                    target='_blank'
                    rel='noopener'>
                    {tractData.name}
                </a>
            </Typography>
            <Typography variant="body1">
                {`${municipalityList.length > 1 ? 'Municipalities' : 'Municipality'} Containing This Tract`}
            </Typography>
            <Typography variant="body1">
                {municipalityList.join(", ")}
            </Typography>
            <Typography variant="body1">
                {`Population: ${tractData.tot_pp}`}
            </Typography>
        </TitleWrapper >

    )
}

export default TractSummary