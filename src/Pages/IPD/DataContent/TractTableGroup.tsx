import { memo } from 'react';
import { Box, Link, Typography, styled } from '@mui/material';
import TractIndicatorTable from './TractIndicatorTable';
import '../../../index.css';
import { useGetBoundaryTractDataQuery } from '../../../redux/services/ipd';
import { useAppSelector } from '../../../redux/hooks';
import { CentroidList } from '../../../types';
import _tractList from '../../../assets/json/tractCentroids.json';
import { BASE_URL } from '../../../consts';

const tractList: CentroidList = _tractList;

export const StyledTextContainer = styled(Box)(({ theme }) => ({
  [theme.breakpoints.down('xxl')]: {
    flexDirection: 'column',
    gap: 0,
  },
  display: 'flex',
  flexDirection: 'row',
  gap: theme.spacing(2),
}));

const TractTableGroup = memo(function TractTableGroup() {
  const selectedId = useAppSelector((state) => state.data.selectedId);

  const { data } = useGetBoundaryTractDataQuery(selectedId);
  console.log('TractTableGroup data:', data);

  if (!data) return <></>;

  const tableGroup = data.map((tract, index) => {
    const centroid = tractList[tract.geoid];
    const url = BASE_URL + `map?lat=${centroid.coords[1]}&lng=${centroid.coords[0]}&layer=tract&id=${tract.geoid}`;
    const tractText = `Census Tract: ${tract.name}`;
    return (
      <Box key={index + '_' + tract.geoid} paddingBottom={1}>
        <Box paddingX={1} display="flex" justifyContent="space-between">
          <Box display="flex" marginTop="auto">
            <Typography variant="h3" fontWeight={700}>
              {`${index + 1}/${data.length}`}&nbsp;
            </Typography>
            <Typography variant="h3">|&nbsp;</Typography>
            {parseInt(tract.tot_pop) > 0 ? (
              <Link variant="h3" href={url}>
                {tractText}
              </Link>
            ) : (
              <Typography variant="h3">{tractText}</Typography>
            )}
          </Box>
          <StyledTextContainer>
            <Typography variant="body1">{`Title VI Compliance Score: ${tract.comp_score ? tract.comp_score + '/36' : 'N/A'}`}</Typography>
            <Typography variant="body1">{`Population: ${tract.tot_pop ? tract.tot_pop.toLocaleString() : '0'}`}</Typography>
          </StyledTextContainer>
        </Box>
        <TractIndicatorTable tractData={tract} />
      </Box>
    );
  });

  return (
    <>
      {tableGroup}
      <div className="page-break" />
    </>
  );
});

export default TractTableGroup;
