import { Box } from '@mui/material';
import MapboxMap from '../Components/Map/MapboxMap';
import Sidebar from '../Components/Sidebar/Sidebar';
import { DataContent } from '../Components/DataContent/DataContent';
import SidebarSelectionContent from '../Components/SidebarSelectionContent/SidebarSelectionContent';
import { HEADER_HEIGHT, SIDEBAR_WIDTH } from '../consts';
import { useAppSelector } from '../redux/hooks';
import LandingContent from '../Components/LandingContent/LandingContent';
import '../App.css';

function Dashboard() {
    const tractData = useAppSelector((state) => state.data.selectedTractData);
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
                <Box className="data-content" boxShadow={2} zIndex={1} width="40%">
                    {Object.keys(tractData).length ? <DataContent /> : <LandingContent />}
                </Box>
            </Box>
        </>
    );
}

export default Dashboard;
