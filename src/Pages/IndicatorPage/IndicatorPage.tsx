import { Box } from '@mui/material';
import IndicatorBlog from './IndicatorBlog';
import IndicatorPageNavigator from './IndicatorPageNavigator';

function IndicatorPage() {
  return (
    <Box>
      <IndicatorPageNavigator />
      <IndicatorBlog />
    </Box>
  );
}

export default IndicatorPage;
