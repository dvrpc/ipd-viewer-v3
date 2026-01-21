import { Box, Typography, styled } from '@mui/material';
import { useAppSelector } from '../../../redux/hooks';
import ipdScoreLegendUrl from '../../../assets/images/ipd-score-legend.png';
import { indicatorOptionMap } from '../../../consts';

const StyledLegendWrapper = styled(Box)({
  zIndex: 1,
  backgroundColor: 'white',
  position: 'relative',
  marginLeft: 'auto',
  marginRight: 12,
  width: '200px',
  boxShadow: '0 0 10px 2px rgba(0, 0, 0, 0.1)',
  borderRadius: '4px',
  display: 'flex',
  bacground: 'white',
  flexDirection: 'column',
  alignItems: 'center',
});

const classificationColorMap = {
  'Well Above Average': '#253494',
  'Above Average': '#2c7fb8',
  Average: '#41b6c4',
  'Below Average': '#a1dab4',
  'Well Below Average': '#ffffcc',
  'No Data': '#E0E0E0',
};

function Legend() {
  const selectedIndicator = useAppSelector((state) => state.data.sidebarFilters.selectedIndicator);

  const isIpd = selectedIndicator === 'ipd_default';
  return (
    <Box position="absolute" left={`calc(60% - 212px)`} bottom={16} zIndex={1}>
      <StyledLegendWrapper height={isIpd ? 165 : 200}></StyledLegendWrapper>
    </Box>
  );
}

export default Legend;
