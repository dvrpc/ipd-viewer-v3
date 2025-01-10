import { memo } from 'react';
import { Box, Link, Typography } from '@mui/material';
import TractIndicatorTable from './TractIndicatorTable';
import '../../../index.css';
import { useGetBoundaryTractDataQuery } from '../../../redux/services/ipd';
import { useAppSelector } from '../../../redux/hooks';
import { CentroidList } from '../../../types';
import _tractList from '../../../assets/json/tractCentroids.json';
import { BASE_URL } from '../../../consts';

const tractList: CentroidList = _tractList;

const TractTableGroup = memo(function TractTableGroup() {
  const selectedId = useAppSelector((state) => state.data.selectedId);

  const { data } = useGetBoundaryTractDataQuery(selectedId);

  if (!data) return <></>;

  const tableGroup = data.map((tract, index) => {
    const centroid = tractList[tract.geoid20];
    const url = BASE_URL + `map?lat=${centroid.coords[1]}&lng=${centroid.coords[0]}&layer=tract&id=${tract.geoid20}`;
    const tractText = `Census Tract: ${tract.name}`;
    return (
      <Box key={index + '_' + tract.geoid20} paddingBottom={1}>
        <Box paddingX={1} display="flex" justifyContent="space-between">
          <Box display="flex">
            <Typography variant="h3" fontWeight={700}>
              {`${index + 1}/${data.length}`}&nbsp;
            </Typography>
            <Typography variant="h3">|&nbsp;</Typography>
            {parseInt(tract.tot_pp) > 0 ? (
              <Link variant="h3" href={url}>
                {tractText}
              </Link>
            ) : (
              <Typography variant="h3">{tractText}</Typography>
            )}
          </Box>

          <Typography variant="body1">{`Population: ${tract.tot_pp.toLocaleString()}`}</Typography>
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
