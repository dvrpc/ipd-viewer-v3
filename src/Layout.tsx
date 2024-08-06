import { Outlet, useLocation } from 'react-router-dom';
import Header from './Components/Header/Header';
import { Box } from '@mui/material';
import Footer from './Components/Footer/Footer';

function Layout() {
  const location = useLocation();
  const isMap = location.pathname === '/map'
  return (
    <Box height="100vh" bgcolor="#F0F0F0">
      <Header />
      <Outlet />
      {!isMap && <Footer />}
    </Box>
  );
}

export default Layout;
