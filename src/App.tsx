import { Box } from '@mui/material';
import './App.css';
import MapboxMap from './Components/Map/MapboxMap';
import Sidebar from './Components/Sidebar/Sidebar';
import Header from './Components/Header/Header';
import { DataContent } from './Components/DataContent/DataContent';
import SidebarSelectionContent from './Components/SidebarSelectionContent/SidebarSelectionContent';

function App() {
  return (
    <Box display="flex" flexDirection="column" height="100vh">
      <Header />
      <Box className="main-content">
        <Box boxShadow={2} zIndex={1}>
          <SidebarSelectionContent />
          <Sidebar />
        </Box>
        <MapboxMap />
        <DataContent />
      </Box>
    </Box>
  );
}

export default App;
