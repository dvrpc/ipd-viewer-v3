import {
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemIcon
} from '@mui/material';
import TuneIcon from '@mui/icons-material/Tune';
import LayersIcon from '@mui/icons-material/Layers';
import { useState } from 'react';

interface Props {
  drawerOpen: boolean;
  text: string;
  index: number;
}

function SidebarItem(props: Props) { 
  const [open, setOpen] = useState(false);
  const { drawerOpen, text, index } = props;

  const handleClick = () => {
    setOpen(true)
  };

  return (
    <ListItem key={text} disablePadding sx={{ display: 'block' }}>
      <ListItemButton
        sx={{
          minHeight: 48,
          justifyContent: drawerOpen ? 'initial' : 'center',
          px: 2.5
        }}
        onClick={handleClick}
      >
        <ListItemIcon
          sx={{
            minWidth: 0,
            mr: drawerOpen ? 3 : 'auto',
            justifyContent: 'center'
          }}
        >
          {index % 2 === 0 ? <TuneIcon /> : <LayersIcon />}
        </ListItemIcon>
        <ListItemText primary={text} sx={{ opacity: drawerOpen ? 1 : 0 }} />
      </ListItemButton>
      {}
    </ListItem>
  );
}

export default SidebarItem;
