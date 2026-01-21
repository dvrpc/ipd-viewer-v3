import { Box, styled } from '@mui/material';
import MapboxMap from './Map/MapboxMap';
import { useState } from 'react';

import { HEADER_HEIGHT, SIDEBAR_WIDTH } from '../../consts';
import { useAppSelector } from '../../redux/hooks';
import '../../App.css';
import Content from './Content/Content';

export const StyledMainContent = styled(Box)(({ theme }) => ({
  [theme.breakpoints.down('sm')]: {
    width: '100%',
    height: `calc(100% - ${HEADER_HEIGHT}px)`,
    flexDirection: 'column',
  },
  [theme.breakpoints.up('sm')]: {
    top: HEADER_HEIGHT,
    position: 'relative',
    height: `calc(100% - ${HEADER_HEIGHT}px)`,
  },
  display: 'flex',
  flexGrow: 1,
}));

export const StyledContentWrapper = styled(Box)(({ theme }) => ({
  [theme.breakpoints.down('sm')]: {
    width: `calc(100% - ${theme.spacing(7)} + 1px)`,
    height: '30%',
    position: 'relative',
    top: HEADER_HEIGHT,
    left: SIDEBAR_WIDTH,
  },
  [theme.breakpoints.up('sm')]: {
    width: '40%',
  },
  boxShadow: theme.spacing(2),
  zIndex: 1,
  backgroundColor: 'white',
}));

function LEPDashboard() {
  const [selectedProperties, setSelectedProperties] = useState<Record<string, any> | null>(null);
  const [selectedLayer, setSelectedLayer] = useState<string>('lep-population');
  const selectedId = useAppSelector((state) => state.data.selectedId);

  return (
    <>
      <StyledMainContent>
        <MapboxMap onTractClick={setSelectedProperties} />
        <StyledContentWrapper className="data-content">
          <Content
            selectedProperties={selectedProperties}
            selectedLayer={selectedLayer}
            onLayerChange={setSelectedLayer}
          />
        </StyledContentWrapper>
      </StyledMainContent>
    </>
  );
}

export default LEPDashboard;
