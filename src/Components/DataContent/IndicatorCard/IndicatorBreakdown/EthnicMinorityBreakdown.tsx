import { Box, Grid, Typography } from '@mui/material';
import { CensusBreakdown } from '../../../../types';

interface Props {
  censusBreakdown: CensusBreakdown;
}

const labelMap = {
  blk_est: 'Black or African American Alone',
  aia_est: 'American Indian and Alaska Native alone',
  asn_est: 'Asian alone',
  hpi_est: 'Native Hawaiian and Other Pacific Islander alone',
  oth_est: 'Some Other Race alone',
  two_est: 'Two or More Races:',
};
function EthnicMinorityBreakdown(props: Props) {
  const { censusBreakdown } = props;
  const { blk_est } = censusBreakdown;

  return (
    <Grid container rowSpacing={1}>
      {Object.entries(labelMap).map(([field, label]) => (
        <>
          <Grid item xs={8}>
            <Typography variant="body1">{label}</Typography>
          </Grid>
          <Grid item xs={4}>
            <Typography variant="body1">{censusBreakdown[field]}</Typography>
          </Grid>
        </>
      ))}
      {/* <Grid item xs={6}>
        <Typography variant="body1">Black or African American Alone</Typography>
      </Grid>
      <Grid item xs={6}>
        <Typography variant="body1">Black or African American Alone</Typography>
        {blk_est}
      </Grid>
      <Grid item xs={6}>
        <Typography variant="body1">Black or African American Alone</Typography>
      </Grid>
      <Grid item xs={6}>
        <Typography variant="body1">Black or African American Alone</Typography>
      </Grid> */}
    </Grid>
  );
}

export default EthnicMinorityBreakdown;
