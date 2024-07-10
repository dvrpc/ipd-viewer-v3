import { Box, Grid, Typography } from '@mui/material';
import { CensusTranslatedVariables } from '../../../types';
import { useAppSelector } from '../../../redux/hooks';
import { Fragment } from 'react/jsx-runtime';

interface Props {
  labelMap: Partial<Record<CensusTranslatedVariables, string>>;
}

function Breakdown(props: Props) {
  const { labelMap } = props;
  const censusBreakdown = useAppSelector((state) => state.data.censusBreakdown);

  return (
    <Box>
      <Box textAlign="center" paddingBottom={2}>
        <Typography variant="body1">Insert description here</Typography>
      </Box>
      <Grid container rowSpacing={1}>
        {Object.entries(labelMap).map(([field, label]) => (
          <Fragment key={field}>
            <Grid item xs={8}>
              <Typography variant="body1">{label}</Typography>
            </Grid>
            <Grid item xs={4}>
              <Typography variant="body1">{censusBreakdown[field as CensusTranslatedVariables]}</Typography>
            </Grid>
          </Fragment>
        ))}
      </Grid>
    </Box>
  );
}

export default Breakdown;
