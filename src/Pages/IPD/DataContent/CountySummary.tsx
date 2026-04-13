import { Typography } from '@mui/material';
import { TitleWrapper } from './consts';
import { useAppSelector } from '../../../redux/hooks';
import { useGetBoundaryTractDataQuery } from '../../../redux/services/ipd';

interface Props {
  print: boolean;
}

function CountySummary(props: Props) {
  const { print } = props;
  const countyId = useAppSelector((state) => state.data.selectedId);
  const { data } = useGetBoundaryTractDataQuery(countyId);

  if (!data) return <></>;

  const coName = data[0].co_name;
  const estimatedPop = data.reduce((n, { tot_pop }) => n + parseInt(tot_pop), 0);

  return (
    <TitleWrapper print={print}>
      <Typography variant="h2">{`${coName} County`}</Typography>
      <Typography variant="body1">{`Number of tracts within this County: ${data.length}`}</Typography>
      <Typography variant="body1">{`Estimated Population: ${estimatedPop.toLocaleString()}`}</Typography>
    </TitleWrapper>
  );
}

export default CountySummary;
