import { Outlet, useLocation } from 'react-router-dom';
import Header from './Components/Header';
import { Box } from '@mui/material';
import Footer from './Components/Footer';

function Layout() {
  const location = useLocation();
  const isMap = location.pathname === '/ipd' || location.pathname == '/lep';
  return (
    <Box height="100vh" bgcolor="#F0F0F0">
      <Header />
      {!isMap ? (
        <Box>
          <Outlet />
        </Box>
      ) : (
        <Outlet />
      )}

      {!isMap && <Footer />}
    </Box>
  );
}

export default Layout;
