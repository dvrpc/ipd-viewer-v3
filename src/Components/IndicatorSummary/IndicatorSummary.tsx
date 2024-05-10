import { Box } from '@mui/material';

interface Props {
  category: string;
  value: number;
  countyAverage: number;
  regionalAverage: number;
}

function IndicatorSummary(props: Props) {
  const { category, value, countyAverage, regionalAverage } = props;

  return (
    <Box textAlign="center">
      <span>{category}</span>
      <br />
      <span style={{ fontSize: 36, fontWeight: 'bold' }}>{`${value
        }%`}</span>
      <br />
      <span>{`County: ${countyAverage}% | Regional: ${regionalAverage
        }%`}</span>
    </Box>
  );
}

export default IndicatorSummary;
