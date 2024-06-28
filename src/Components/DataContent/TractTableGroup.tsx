import { memo } from 'react';
import { IpdTractData } from '../../types';
import { Box, Typography } from '@mui/material';
import TractIndicatorTable from './TractIndicatorTable';
import '../../index.css';

interface Props {
  tractData: IpdTractData[];
  print?: boolean
}

const TractTableGroup = memo(function TractTableGroup(props: Props) {
  const { tractData, print } = props;
  console.log(print)

  const tableGroup = tractData.map((tract, index) => (
    <Box key={index + '_' + tract.geoid20} paddingBottom={1} >
      <Box paddingX={1} display="flex" justifyContent="space-between">
        <Box display="flex">
          <Typography variant="h3" fontWeight={700}>
            {`${index + 1}/${tractData.length}`}&nbsp;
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
  )

});

export default TractTableGroup;
