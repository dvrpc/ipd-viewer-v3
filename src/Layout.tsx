import { Outlet } from 'react-router-dom';
import Header from './Components/Header/Header';
import { Box } from '@mui/material';

function Layout() {
  return (
    <Box height="100vh">
      <Header />
      <Outlet />
    </Box>
  );
}

export default Layout;
