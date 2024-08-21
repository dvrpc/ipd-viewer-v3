import { memo } from 'react';
import { IpdTractData, MapOptions } from '../../../types';
import { Box, Typography } from '@mui/material';
import TractIndicatorTable from './TractIndicatorTable';
import '../../../index.css';
import { useGetCountyTractDataQuery, useGetMunicipalityTractDataQuery } from '../../../redux/services/ipd';
import { useAppSelector } from '../../../redux/hooks';

interface Props {
  selectedLayer: MapOptions;
}

const TractTableGroup = memo(function TractTableGroup(props: Props) {
  const { selectedLayer } = props;
  const selectedId = useAppSelector((state) => state.data.selectedId);

  const { data, isFetching } = useGetMunicipalityTractDataQuery(selectedId);

  if (!data) return <></>;

  const tableGroup = data.map((tract, index) => (
    <Box key={index + '_' + tract.geoid20} paddingBottom={1}>
      <Box paddingX={1} display="flex" justifyContent="space-between">
        <Box display="flex">
          <Typography variant="h3" fontWeight={700}>
            {`${index + 1}/${data.length}`}&nbsp;
          </Typography>
          <Typography variant="h3">{`| Census Tract: ${tract.name}`}</Typography>
        </Box>

        <Typography variant="body1">{`Population: ${tract.tot_pp}`}</Typography>
      </Box>
      <TractIndicatorTable tractData={tract} />
    </Box>
  ));
  return (
    <>
      {tableGroup}
      <div className="page-break" />
    </>
  );
});

export default TractTableGroup;
