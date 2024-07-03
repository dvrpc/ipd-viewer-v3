import { useAppSelector } from '../../redux/hooks';
import { IpdTractData } from '../../types';
import { Typography } from '@mui/material';
import { TitleWrapper } from './consts';

interface Props {
  tractData: IpdTractData[];
  print: boolean;
}

function MunicipalitySummary(props: Props) {
  const { tractData, print } = props;
  const munName = useAppSelector((state) => state.data.sidebarFilters.selectedMunicipality);
  const coName = tractData[0].co_name;
  const estimatedPop = tractData.reduce((n, { tot_pp }) => n + parseInt(tot_pp), 0);

  return (
    <TitleWrapper print={print}>
      <Typography variant="h2">{`${munName}, ${coName} County`}</Typography>
      <Typography variant="body1">{`Number of tracts within this municipality: ${tractData.length}`}</Typography>
      <Typography variant="body1">{`Estimated Population: ${estimatedPop}`}</Typography>
    </TitleWrapper>
  );
}

export default MunicipalitySummary;
