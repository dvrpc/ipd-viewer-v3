import {
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemIcon
} from '@mui/material';
import TuneIcon from '@mui/icons-material/Tune';
import LayersIcon from '@mui/icons-material/Layers';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { useState } from 'react';
import { setSelectedContent } from '../../redux/slices/sidebarSlice';
import { useAppDispatch } from '../../redux/hooks';
import { SidebarOptions } from '../../types';

interface Props {
  drawerOpen: boolean;
  text: SidebarOptions;
  index: number;
}

function SidebarItem(props: Props) {
  const dispatch = useAppDispatch();
  const [open, setOpen] = useState(false);
  const { drawerOpen, text, index } = props;

  const handleClick = () => {
    console.log(open)
    dispatch(setSelectedContent(text));
    // setOpen(!open);
  };

  return (
    <ListItem key={text} disablePadding sx={{ display: 'block', zIndex: 0 }}>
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
        {drawerOpen && (
          <>
            <ListItemText primary={text} sx={{ opacity: drawerOpen ? 1 : 0 }} />
            <ListItemIcon>
              <ArrowForwardIosIcon />
            </ListItemIcon>
          </>
        )}
      </ListItemButton>
    </ListItem>
  );
}

export default SidebarItem;
