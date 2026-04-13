import { useAppSelector } from '../../../redux/hooks';
import { Box, Typography } from '@mui/material';
import { TitleWrapper } from './consts';
import { useGetBoundaryTractDataQuery } from '../../../redux/services/ipd';

interface Props {
  print: boolean;
}

function MunicipalitySummary(props: Props) {
  const { print } = props;
  const munName = useAppSelector((state) => state.data.selectedMunicipality);
  const geoid = useAppSelector((state) => state.data.selectedId);

  const { data } = useGetBoundaryTractDataQuery(geoid);

  if (!data) return <></>;

  const coName = data[0].co_name;
  const estimatedPop = data.reduce((n, { tot_pop }) => n + parseInt(tot_pop), 0);

  return (
    <TitleWrapper print={print}>
      <Box maxWidth="65%" margin="auto">
        <Typography variant="h2">{`${munName}, ${coName} County`}</Typography>
        <Typography variant="body1">{`Number of tracts within this municipality: ${data.length}`}</Typography>
        <Typography variant="body1">{`Estimated Population: ${estimatedPop.toLocaleString()}`}</Typography>
      </Box>
    </TitleWrapper>
  );
}

export default MunicipalitySummary;
