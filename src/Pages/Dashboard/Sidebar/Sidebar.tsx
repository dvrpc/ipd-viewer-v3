// eslint-disable-next-line import/named
import { CSSObject, List, Theme, styled } from '@mui/material';
import MuiDrawer from '@mui/material/Drawer';
import TuneIcon from '@mui/icons-material/Tune';
import LayersIcon from '@mui/icons-material/Layers';
import { Fragment, useEffect, useState } from 'react';
import SidebarItem from './SidebarItem';
import { useAppSelector } from '../../../redux/hooks';
import { Entries, SidebarOptions } from '../../../types';
import { HEADER_HEIGHT } from '../../../consts';

const drawerWidth = 240;

const openedMixin = (theme: Theme): CSSObject => ({
  width: drawerWidth,
  zIndex: 999,
  top: HEADER_HEIGHT,
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: 'hidden',
});

const closedMixin = (theme: Theme): CSSObject => ({
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  zIndex: 999,
  top: HEADER_HEIGHT,
  overflowX: 'hidden',
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up('sm')]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== 'open',
})(({ theme, open }) => ({
  width: drawerWidth,
  flexShrink: 0,
  position: 'absolute',
  height: `calc(100vh - ${HEADER_HEIGHT}px)`,
  zIndex: 999,
  whiteSpace: 'nowrap',
  boxSizing: 'border-box',
  ...(open && {
    ...openedMixin(theme),
    '& .MuiDrawer-paper': openedMixin(theme),
  }),
  ...(!open && {
    ...closedMixin(theme),
    '& .MuiDrawer-paper': closedMixin(theme),
  }),
}));

type Items = {
  // eslint-disable-next-line no-unused-vars
  [key in SidebarOptions]: JSX.Element;
};

const items: Items = {
  Filters: <TuneIcon />,
  'Map Options': <LayersIcon />,
  '': <></>,
} as Record<SidebarOptions, JSX.Element>;

function Sidebar() {
  const sidebarSelection = useAppSelector((state) => state.data.sidebarFilters.selectedContent);
  const [open, setOpen] = useState(false);

  const handleMouseOver = () => {
    if (!open) {
      setOpen(true);
    }
  };

  const handleMouseLeave = () => {
    if (open && sidebarSelection === '') {
      setOpen(false);
    }
  };

  useEffect(() => {
    if (sidebarSelection === '') {
      setOpen(false);
    }
  }, [sidebarSelection]);

  const itemEntries = Object.entries(items) as Entries<Items>;

  return (
    <Drawer
      className="sidebar"
      variant="permanent"
      open={open}
      onMouseOver={handleMouseOver}
      onMouseLeave={handleMouseLeave}
    >
      <List>
        {itemEntries.map(([text, icon], index) => {
          if (text === '') return <Fragment key={index}></Fragment>;
          return <SidebarItem key={index} drawerOpen={open} text={text} index={index} icon={icon} />;
        })}
      </List>
    </Drawer>
  );
}

export default Sidebar;
