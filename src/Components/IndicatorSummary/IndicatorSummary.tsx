import { Box, Paper, styled } from '@mui/material';

interface Props {
  category: string;
  value: number;
  countyAverage: number;
  regionalAverage: number;
}

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary,
}));


function IndicatorSummary(props: Props) {
  const { category, value, countyAverage, regionalAverage } = props;

  return (
    <Item>
      <span>{category}</span>
      <br />
      <span style={{ fontSize: 32, fontWeight: 'bold' }}>{`${value
        }%`}</span>
      <br />
      <span>{`County: ${countyAverage}% | Regional: ${regionalAverage
        }%`}</span>
    </Item>
  );
}

export default IndicatorSummary;
