import { Box, Typography, Link } from '@mui/material';
import { CensusTranslatedVariables } from '../../../types';
import { useAppSelector } from '../../../redux/hooks';
import BreakdownTable from './BreakdownTable';

interface Props {
  description: string,
  labelMap: Partial<Record<CensusTranslatedVariables, string>>;
  link: string
}

function Breakdown(props: Props) {
  const { description, labelMap, link } = props;
  const censusBreakdown = useAppSelector((state) => state.data.censusBreakdown);
  const totalPopulation = useAppSelector((state) => state.data.selectedTractData[0].tot_pp);


  return (
    <Box>
      <Box textAlign="center" paddingBottom={2} paddingTop={1}>
        <Typography variant="body1">{description}</Typography>
      </Box>
      <BreakdownTable censusBreakdown={censusBreakdown} labelMap={labelMap} totalPopulation={parseInt(totalPopulation)} />
      <Box textAlign="center" paddingTop={2} paddingBottom={1}>
        <Link variant="body1" href={link}>
          Read more about this indicator
        </Link>
      </Box>
    </Box>
  );
}

export default Breakdown;
