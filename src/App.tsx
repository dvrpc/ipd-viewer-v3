import { Box } from '@mui/material';
import './App.css';
import MapboxMap from './Components/Map/MapboxMap';
import Sidebar from './Components/Sidebar/Sidebar';
import Header from './Components/Header/Header';
import { DataContent } from './Components/DataContent/DataContent';
import SidebarSelectionContent from './Components/SidebarSelectionContent/SidebarSelectionContent';
import { HEADER_HEIGHT, SIDEBAR_WIDTH } from './consts';

function App() {
  return (
    <Box display="flex" flexDirection="column" height="100vh">
      <Header />
      <Box boxShadow={2} zIndex={1}>
        <SidebarSelectionContent />
        <Sidebar />
      </Box>
      <Box
        className="main-content"
        left="66px"
        position="relative"
        width={`calc(100% - ${SIDEBAR_WIDTH}px)`}
        height={`calc(100% - ${HEADER_HEIGHT}px)`}
      >
        <MapboxMap />
        <DataContent />
      </Box>
    </Box>
  );
}

export default App;
