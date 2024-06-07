import { CSSObject, List, Theme, styled } from '@mui/material';
import MuiDrawer from '@mui/material/Drawer';
import TuneIcon from '@mui/icons-material/Tune';
import LayersIcon from '@mui/icons-material/Layers';
import InfoIcon from '@mui/icons-material/Info';
import { ReactNode, useEffect, useState } from 'react';
import SidebarItem from './SidebarItem';
import { useAppSelector } from '../../redux/hooks';
import { SidebarOptions } from '../../types';
import { HEADER_HEIGHT } from '../../consts';

const drawerWidth = 240;

const openedMixin = (theme: Theme): CSSObject => ({
  width: drawerWidth,
  zIndex: 0,
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen
  }),
  overflowX: 'hidden'
});

const closedMixin = (theme: Theme): CSSObject => ({
  transition: theme.transitions.create('width', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen
  }),
  zIndex: 0,
  overflowX: 'hidden',
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up('sm')]: {
    width: `calc(${theme.spacing(8)} + 1px)`
  }
});

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== 'open'
})(({ theme, open }) => ({
  width: drawerWidth,
  flexShrink: 0,
  zIndex: 0,
  whiteSpace: 'nowrap',
  boxSizing: 'border-box',
  position: 'absolute',
  height: `calc(100% - ${HEADER_HEIGHT}px)`,
  ...(open && {
    ...openedMixin(theme),
    '& .MuiDrawer-paper': openedMixin(theme)
  }),
  ...(!open && {
    ...closedMixin(theme),
    '& .MuiDrawer-paper': closedMixin(theme)
  })
}));

type Items = {
  [key in SidebarOptions]: JSX.Element;
};

const items: Items = {
  Filters: <TuneIcon />,
  'Map Options': <LayersIcon />,
  '': <></>
};

function Sidebar() {
  const sidebarSelection = useAppSelector(
    (state) => state.sidebar.selectedContent
  );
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

  return (
    <Drawer
      className="sidebar"
      variant="permanent"
      open={open}
      onMouseOver={handleMouseOver}
      onMouseLeave={handleMouseLeave}
      PaperProps={{
        style: {
          position: 'relative'
        }
      }}
    >
      <List>
        {Object.entries(items).map(([text, icon], index) => {
          if (text === '') return <></>;
          return (
            <SidebarItem
              drawerOpen={open}
              text={text as SidebarOptions}
              index={index}
              icon={icon}
            />
          );
        })}
      </List>
    </Drawer>
  );
}

export default Sidebar;
