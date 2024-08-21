import { Box, Typography, Link, CircularProgress } from '@mui/material';
import { CensusTranslatedVariables } from '../../../../types';
import { useAppSelector } from '../../../../redux/hooks';
import BreakdownTable from './BreakdownTable';
import { useGetCensusDataQuery } from '../../../../redux/services/census';
import { FetchBaseQueryError } from '@reduxjs/toolkit/query';

interface Props {
  description: string;
  labelMap: Partial<Record<CensusTranslatedVariables, string>>;
  link: string;
}

function Breakdown(props: Props) {
  const { description, labelMap, link } = props;
  const geoid = useAppSelector((state) => state.data.selectedId);
  const totalPopulation = useAppSelector((state) => state.data.selectedTractData.tot_pp);

  const { data, isError, error, isFetching } = useGetCensusDataQuery(geoid);

  return (
    <Box>
      <Box textAlign="center" paddingBottom={2} paddingTop={1}>
        <Typography variant="body1">{description}</Typography>
      </Box>
      {!isFetching ? (
        data && (
          <BreakdownTable censusBreakdown={data} labelMap={labelMap} totalPopulation={parseInt(totalPopulation)} />
        )
      ) : (
        <CircularProgress />
      )}
      {isError && (
        // @ts-expect-error: Unreachable code error
        <Box color="red">{`${error.status}: Issue loading census data, try refreshing...`}</Box>
      )}
      <Box textAlign="center" paddingTop={2} paddingBottom={1}>
        <Link variant="body1" href={link}>
          Read more about this indicator
        </Link>
      </Box>
    </Box>
  );
}

export default Breakdown;
