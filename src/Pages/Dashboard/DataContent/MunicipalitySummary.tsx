import { useAppSelector } from '../../../redux/hooks';
import { IpdTractData } from '../../../types';
import { Typography } from '@mui/material';
import { TitleWrapper } from './consts';
import { useGetMunicipalityTractDataQuery } from '../../../redux/services/ipd';

interface Props {
  print: boolean;
}

function MunicipalitySummary(props: Props) {
  const { print } = props;
  const munName = useAppSelector((state) => state.data.sidebarFilters.selectedMunicipality);
  const geoid = useAppSelector((state) => state.data.selectedId);

  const { data } = useGetMunicipalityTractDataQuery(geoid);

  if (!data) return <></>;

  const coName = data[0].co_name;
  const estimatedPop = data.reduce((n, { tot_pp }) => n + parseInt(tot_pp), 0);

  return (
    <TitleWrapper print={print}>
      <Typography variant="h2">{`${munName}, ${coName} County`}</Typography>
      <Typography variant="body1">{`Number of tracts within this municipality: ${data.length}`}</Typography>
      <Typography variant="body1">{`Estimated Population: ${estimatedPop}`}</Typography>
    </TitleWrapper>
  );
}

export default MunicipalitySummary;
