import { Box, ToggleButton, ToggleButtonGroup, styled } from '@mui/material';
import BarChartIcon from '@mui/icons-material/BarChart';
import TableChartIcon from '@mui/icons-material/TableChart';

interface Props {
  handleToggle: () => void;
  value: string;
  untoggleable: boolean;
}

const StyledToggleButton = styled(ToggleButton)(({ theme }) => ({
  [theme.breakpoints.down('lg')]: {
    height: '40px',
    width: '40px',
  },
}));

function ViewSwitch(props: Props) {
  const { handleToggle, value, untoggleable } = props;

  return (
    <Box position="absolute" right={0} top={0} zIndex={3} maxHeight="40px">
      <ToggleButtonGroup value={value} exclusive disabled={untoggleable} onChange={handleToggle}>
        <StyledToggleButton value="chart" aria-label="chart view">
          <BarChartIcon />
        </StyledToggleButton>
        <StyledToggleButton value="table" aria-label="table view">
          <TableChartIcon />
        </StyledToggleButton>
      </ToggleButtonGroup>
    </Box>
  );
}

export default ViewSwitch;
