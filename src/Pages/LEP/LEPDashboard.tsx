import { Box, styled } from '@mui/material';
import MapboxMap from './Map/MapboxMap';
import Sidebar from './Sidebar/Sidebar';
import { DataContent } from './DataContent/DataContent';
import SidebarSelectionContent from './SidebarSelectionContent/SidebarSelectionContent';
import { HEADER_HEIGHT, SIDEBAR_WIDTH } from '../../consts';
import { useAppSelector } from '../../redux/hooks';
import LandingContent from './LandingContent/LandingContent';
import '../../App.css';

export const StyledMainContent = styled(Box)(({ theme }) => ({
  [theme.breakpoints.down('sm')]: {
    width: '100%',
    height: `calc(100% - ${HEADER_HEIGHT}px)`,
    flexDirection: 'column'
  },
  [theme.breakpoints.up('sm')]: {
    top: HEADER_HEIGHT,
    position: "relative",
    height: `calc(100% - ${HEADER_HEIGHT}px)`,

  },
  display: 'flex',
  flexGrow: 1
}));

export const StyledContentWrapper = styled(Box)(({ theme }) => ({
  [theme.breakpoints.down('sm')]: {
    width: `calc(100% - ${theme.spacing(7)} + 1px)`,
    height: '30%',
    position: 'relative',
    top: HEADER_HEIGHT,
    left: SIDEBAR_WIDTH
  },
  [theme.breakpoints.up('sm')]: {
    width: '40%'
  },
  boxShadow: theme.spacing(2),
  zIndex: 1,
  backgroundColor: 'white'
}));



function LEPDashboard() {
  const selectedId = useAppSelector((state) => state.data.selectedId);

  return (
    <>

      <StyledMainContent>
        <MapboxMap />
        <StyledContentWrapper className="data-content" >
          <LandingContent />
          {/* {selectedId ? <DataContent /> : <LandingContent />} */}
        </StyledContentWrapper>
      </StyledMainContent>
    </>
  );
}

export default LEPDashboard;
