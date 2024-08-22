import { Box } from '@mui/material';
import MapboxMap from './Map/MapboxMap';
import Sidebar from './Sidebar/Sidebar';
import { DataContent } from './DataContent/DataContent';
import SidebarSelectionContent from './SidebarSelectionContent/SidebarSelectionContent';
import { HEADER_HEIGHT, SIDEBAR_WIDTH } from '../../consts';
import { useAppSelector } from '../../redux/hooks';
import LandingContent from './LandingContent/LandingContent';
import '../../App.css';

function Dashboard() {
  const selectedId = useAppSelector((state) => state.data.selectedId);

  return (
    <>
      <SidebarSelectionContent />
      <Sidebar />
      <Box
        className="main-content"
        left="66px"
        top={HEADER_HEIGHT}
        position="relative"
        width={`calc(100% - ${SIDEBAR_WIDTH}px)`}
        height={`calc(100% - ${HEADER_HEIGHT}px)`}
      >
        <MapboxMap />
        <Box className="data-content" boxShadow={2} zIndex={1} width="40%" bgcolor="white">
          {selectedId ? <DataContent /> : <LandingContent />}
        </Box>
      </Box>
    </>
  );
}

export default Dashboard;
