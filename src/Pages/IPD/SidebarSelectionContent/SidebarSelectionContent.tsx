// eslint-disable-next-line import/named
import { Box, CSSObject, IconButton, Theme, Typography, styled } from '@mui/material';
import MuiDrawer from '@mui/material/Drawer';

import { useAppDispatch, useAppSelector } from '../../../redux/hooks';
import IndicatorRadioGroup from './IndicatorRadioGroup';
import { DRAWER_WIDTH, HEADER_HEIGHT, SIDEBAR_WIDTH } from '../../../consts';
import CloseIcon from '@mui/icons-material/Close';
import { setSelectedContent } from '../../../redux/slices/dataSlice';
import MapOptionRadioGroup from './MapOptionRadioGroup';

const openedMixin = (theme: Theme): CSSObject => ({
  maxWidth: `calc(100% - ${SIDEBAR_WIDTH}px)`,
  width: DRAWER_WIDTH,
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  left: `calc(${theme.spacing(8)} + 1px)`,
  top: HEADER_HEIGHT,
  overflowX: 'hidden',
});

const closedMixin = (theme: Theme): CSSObject => ({
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),

  overflowX: 'hidden',
  left: `calc(${theme.spacing(8)} + 1px)`,
  top: HEADER_HEIGHT,
  width: 0,
});

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== 'open',
})(({ theme, open }) => ({
  width: DRAWER_WIDTH,
  position: 'absolute',
  height: `calc(100vh - ${HEADER_HEIGHT}px)`,
  zIndex: 1000,
  flexShrink: 0,
  whiteSpace: 'nowrap',
  boxSizing: 'border-box',
  borderLeft: '1px',
  ...(open && {
    ...openedMixin(theme),
    '& .MuiDrawer-paper': openedMixin(theme),
  }),
  ...(!open && {
    ...closedMixin(theme),
    '& .MuiDrawer-paper': closedMixin(theme),
  }),
}));

const SidebarSelectionHeader = styled(Box)({
  display: 'flex',
  height: 39,
  right: 0,
  borderBottom: '1px solid rgba(0, 0, 0, 0.12)',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: 8,
});

const selectionContentMap = {
  Filters: <IndicatorRadioGroup />,
  'Map Options': <MapOptionRadioGroup />,
  '': <></>,
};

const selectionContentTitleMap = {
  Filters: 'Select an Indicator',
  'Map Options': 'Select Geography',
  '': '',
};

function SidebarSelectionContent() {
  const dispatch = useAppDispatch();

  const sidebarSelection = useAppSelector((state) => state.data.sidebarFilters.selectedContent);
  const open = sidebarSelection !== '';

  const selectionContent = selectionContentMap[sidebarSelection];

  const handleClose = () => {
    dispatch(setSelectedContent(''));
  };

  return (
    <Drawer
      className="sidebar"
      variant="permanent"
      open={open}
      PaperProps={{
        style: {
          borderLeft: open ? '1px solid rgba(0, 0, 0, 0.12)' : 0,
          borderRight: 0,
          boxShadow:
            '0px 3px 3px -2px rgba(0,0,0,0.2),0px 3px 4px 0px rgba(0,0,0,0.14),0px 1px 8px 0px rgba(0,0,0,0.12)',
        },
      }}
    >
      <SidebarSelectionHeader>
        <Typography fontSize="22px" fontWeight={700}>
          {selectionContentTitleMap[sidebarSelection]}
        </Typography>
        <IconButton onClick={handleClose} aria-label="close">
          <CloseIcon />
        </IconButton>
      </SidebarSelectionHeader>
      {selectionContent}
    </Drawer>
  );
}

export default SidebarSelectionContent;
