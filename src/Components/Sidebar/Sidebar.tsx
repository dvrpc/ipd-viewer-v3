import {
  CSSObject,
  List,
  Theme,
  styled
} from '@mui/material';
import MuiDrawer from '@mui/material/Drawer';

import { useState } from 'react';
import SidebarItem from './SidebarItem';
import { SidebarOptions } from '../../types';
import { useAppSelector } from '../../redux/hooks';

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
  ...(open && {
    ...openedMixin(theme),
    '& .MuiDrawer-paper': openedMixin(theme)
  }),
  ...(!open && {
    ...closedMixin(theme),
    '& .MuiDrawer-paper': closedMixin(theme)
  })
}));

function Sidebar() {
  const sidebarSelection = useAppSelector(state => state.sidebar.selectedContent)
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

  const items : SidebarOptions[] = ['Filters', 'Layers']


  return (
    <Drawer
      
      className="sidebar"
      variant="permanent"
      open={open}
      onMouseOver={handleMouseOver}
      onMouseLeave={handleMouseLeave}
      PaperProps={{
        style: {
          position: "relative"
        }
      }}
    >
      <List>
        {items.map((text, index) => (
          <SidebarItem
            drawerOpen={open}
            text={text}
            index={index}
          />
        ))}
      </List>
    </Drawer>
  );
}

export default Sidebar;
