import { Box } from '@mui/material';
import Footer from '../../Components/Footer/Footer';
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
