import { Box, styled } from '@mui/material';

const StyledLegendWrapper = styled(Box)(({ theme }) => ({
  zIndex: 1,
  backgroundColor: 'white',
  width: '200px',
  height: '200px',
  boxShadow: '0 0 10px 2px rgba(0, 0, 0, 0.1)',
  borderRadius: '4px',
}));

function Legend() {
  return (
    <Box position="absolute" width={`60%`} bottom={16} zIndex={1}>
      <StyledLegendWrapper right={0} bgcolor="white" width={100} height={100}>
        <img src="src/assets/ipd-score-legend.png" height="100%" width="100%" />
      </StyledLegendWrapper>
    </Box>
  );
}

export default Legend;
