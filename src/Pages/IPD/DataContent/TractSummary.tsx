import { IpdTractData } from '../../../types';
import { Typography } from '@mui/material';
import { TitleWrapper } from './consts';

interface Props {
  tractData: IpdTractData;
  print: boolean;
}

function TractSummary(props: Props) {
  const { tractData, print } = props;

  const municipalityList = [tractData.mun1];
  if (tractData.mun2) municipalityList.push(tractData.mun2);
  if (tractData.mun3) municipalityList.push(tractData.mun3);

  return (
    <TitleWrapper print={print}>
      <Typography variant="h2">
        {'Census Tract: '}
        <a
          href={`https://data.census.gov/cedsci/table?g=1400000US${tractData.geoid20}&hidePreview=true&tid=ACSDP5Y2023.DP05&table=DP05`}
          target="_blank"
          rel="noopener noreferrer"
        >
          {tractData.name}
        </a>
      </Typography>
      <Typography variant="body1">
        {`${municipalityList.length > 1 ? 'Municipalities' : 'Municipality'} Containing This Tract`}
      </Typography>
      <Typography variant="body1">{municipalityList.join(', ') + `, ${tractData.co_name} County`}</Typography>
      <Typography variant="body1">{`Population: ${tractData.tot_pp.toLocaleString()}`}</Typography>
      <Typography variant="body1">{`Title VI Compliance Score: ${tractData.ipd_score}`}</Typography>
    </TitleWrapper>
  );
}

export default TractSummary;
