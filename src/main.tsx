import ReactDOM from 'react-dom/client';
import './index.css';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Provider } from 'react-redux';
import { store } from './redux/store.ts';
import { ThemeProvider } from '@emotion/react';
import theme from './theme.ts';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import Layout from './Layout.tsx';
import HomePage from './Pages/HomePage/HomePage.tsx';
import IPDDashboard from './Pages/IPD/Dashboard.tsx';
import IndicatorPage from './Pages/IndicatorPage/IndicatorPage.tsx';
import LEPDashboard from './Pages/LEP/LEPDashboard.tsx';

const router = createBrowserRouter(
  [
    {
      element: <Layout />,
      children: [
        {
          path: '/',
          element: <HomePage />,
        },
        {
          path: '/map',
          element: <IPDDashboard />,
        },
        {
          path: '/lep',
          element: <LEPDashboard />,
        },
        {
          path: '/indicators',
          element: <IndicatorPage />,
        },
      ],
    },
  ],
  {
    basename: process.env.NODE_ENV === 'production' ? '/webmaps/titlevi/' : '/titlevi/',
  },
);

ReactDOM.createRoot(document.getElementById('root')!).render(
  // <React.StrictMode>
  <Provider store={store}>
    <ThemeProvider theme={theme}>
      <RouterProvider router={router} />
    </ThemeProvider>
  </Provider>,
  // </React.StrictMode>
);
