import { Box, CSSObject, IconButton, Theme, Typography, styled } from '@mui/material';
import MuiDrawer from '@mui/material/Drawer';

import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import IndicatorRadioGroup from './IndicatorRadioGroup';
import { headerHeight } from '../../consts';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { setSelectedContent } from '../../redux/slices/sidebarSlice';

const drawerWidth = 360;

const openedMixin = (theme: Theme): CSSObject => ({
  width: drawerWidth,
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen
  }),
  left: `calc(${theme.spacing(8)} + 1px)`,
  top: headerHeight,
  overflowX: 'hidden'
});

const closedMixin = (theme: Theme): CSSObject => ({
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen
  }),
  
  overflowX: 'hidden',
  left: `calc(${theme.spacing(8)} + 1px)`,
  top: headerHeight,
  width: 0
});

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== 'open'
})(({ theme, open }) => ({
  width: drawerWidth,
  position: 'absolute',
  height: `calc(100vh - ${headerHeight}px)`,
  zIndex: 1000,
  flexShrink: 0,
  whiteSpace: 'nowrap',
  boxSizing: 'border-box',
  borderLeft: '1px',
  ...(open && {
    ...openedMixin(theme),
    '& .MuiDrawer-paper': openedMixin(theme)
  }),
  ...(!open && {
    ...closedMixin(theme),
    '& .MuiDrawer-paper': closedMixin(theme)
  })
}));

function SidebarSelectionContent() {
  const dispatch = useAppDispatch();

  const sidebarSelection = useAppSelector(
    (state) => state.sidebar.selectedContent
  );
  const open = sidebarSelection !== '';

  const selectionContent = 'Filters' ? <IndicatorRadioGroup/> : <></>

  const handleClose = () => {
    dispatch(setSelectedContent(''))
  }

  return (
    <Drawer
      className="sidebar"
      variant="permanent"
      open={open}
      PaperProps={{
        style: {
          borderLeft: open ? '1px solid rgba(0, 0, 0, 0.12)' : 0,
          borderRight: 0
        }
      }}
    >
        <Box display='flex' height={40}>
          <IconButton onClick={handleClose}>
            <ArrowBackIcon/>
          </IconButton>
        </Box>
        {selectionContent}

    </Drawer>
  );
}

export default SidebarSelectionContent;
