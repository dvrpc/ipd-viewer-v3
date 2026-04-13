import { Box, Typography, CircularProgress } from '@mui/material';
import { CensusTranslatedVariables } from '../../../../types';
import { useAppSelector } from '../../../../redux/hooks';
import BreakdownTable from './BreakdownTable';
import { useGetCensusDataQuery } from '../../../../redux/services/census';
import { HashLink as Link } from 'react-router-hash-link';

interface Props {
  description: string;
  link: string;
  labelMap?: Partial<Record<CensusTranslatedVariables, string>>;
}

function Breakdown(props: Props) {
  const { description, labelMap, link } = props;
  const geoid = useAppSelector((state) => state.data.selectedId);
  const totalPopulation = useAppSelector((state) => state.data.selectedTractData.tot_pop);

  const { data, isError, error, isFetching } = useGetCensusDataQuery(geoid);

  function getContent() {
    if (!labelMap) {
      return <></>;
    }

    if (isError) {
      // @ts-expect-error: Unreachable code error
      return <Box color="red">{`${error.status}: Issue loading census data, try refreshing...`}</Box>;
    }

    if (!isFetching && data) {
      return <BreakdownTable censusBreakdown={data} labelMap={labelMap} totalPopulation={parseInt(totalPopulation)} />;
    } else {
      return <CircularProgress />;
    }
  }

  return (
    <Box>
      <Box textAlign="left" paddingBottom={labelMap ? 2 : 0} paddingTop={1} paddingX={2}>
        <Typography variant="body1">{description}</Typography>
      </Box>
      {getContent()}
      <Box textAlign="center" paddingTop={2} paddingBottom={1}>
        <Typography variant='body1'>
          <Link smooth to={link}>
            Read more about this indicator
          </Link>
        </Typography>
      </Box>
    </Box>
  );
}

export default Breakdown;
