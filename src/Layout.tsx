import { Outlet } from 'react-router-dom';
import Header from './Components/Header/Header';
import { Box } from '@mui/material';
import Footer from './Components/Footer/Footer';

function Layout() {
  return (
    <Box height="100vh" bgcolor="#F0F0F0">
      <Header />
      <Outlet />
      <Footer />
    </Box>
  );
}

export default Layout;
