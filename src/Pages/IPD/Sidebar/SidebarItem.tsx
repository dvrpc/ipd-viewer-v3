import { ListItem, ListItemButton, ListItemText, ListItemIcon, Box } from '@mui/material';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { ReactNode } from 'react';
import { setSelectedContent } from '../../../redux/slices/dataSlice';
import { useAppDispatch } from '../../../redux/hooks';
import { SidebarOptions } from '../../../types';

interface Props {
  drawerOpen: boolean;
  text: SidebarOptions;
  index: number;
  icon: ReactNode;
}

function SidebarItem(props: Props) {
  const dispatch = useAppDispatch();
  const { drawerOpen, text, icon } = props;

  const handleClick = () => {
    dispatch(setSelectedContent(text));
  };

  return (
    <ListItem key={text} disablePadding sx={{ display: 'block', zIndex: 0 }}>
      <ListItemButton
        sx={{
          minHeight: 48,
          justifyContent: drawerOpen ? 'initial' : 'center',
          px: 2.5,
        }}
        onClick={handleClick}
        aria-label={text}
      >
        <ListItemIcon
          sx={{
            minWidth: 0,
            mr: drawerOpen ? 3 : 'auto',
            justifyContent: 'center',
          }}
        >
          {icon}
        </ListItemIcon>
        {drawerOpen && (
          <Box display="flex" justifyContent="space-between" alignItems="center" width="100%">
            <ListItemText primary={text} sx={{ opacity: drawerOpen ? 1 : 0 }} />
            <ListItemIcon sx={{ minWidth: 26 }}>
              <ArrowForwardIosIcon />
            </ListItemIcon>
          </Box>
        )}
      </ListItemButton>
    </ListItem>
  );
}

export default SidebarItem;
