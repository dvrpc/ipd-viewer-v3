import { Box, ToggleButton, ToggleButtonGroup } from '@mui/material';
import BarChartIcon from '@mui/icons-material/BarChart';
import TableChartIcon from '@mui/icons-material/TableChart';

interface Props {
  handleToggle: () => void;
  value: string;
  untoggleable: boolean;
}
function ViewSwitch(props: Props) {
  const { handleToggle, value, untoggleable } = props;

  return (
    <Box position="absolute" right={0} top={0} zIndex={3}>
      <ToggleButtonGroup value={value} exclusive disabled={untoggleable} onChange={handleToggle}>
        <ToggleButton value="chart">
          <BarChartIcon />
        </ToggleButton>
        <ToggleButton value="table">
          <TableChartIcon />
        </ToggleButton>
      </ToggleButtonGroup>
    </Box>
  );
}

export default ViewSwitch;
