import { Box } from '@mui/material'
import './App.css'
import MapboxMap from './Components/Map/MapboxMap'
import Sidebar from './Components/Layout/Sidebar'
import Header from './Components/Layout/Header'
import Footer from './Components/Layout/Footer'

function App() {

  return (
    <Box
      display='flex'
      flexDirection='column'
      height='100vh'
    >
      <Header/>
      <Box className='main-content'>
        <Sidebar/>
        <MapboxMap/>

      </Box>
      <Footer/>
    </Box>
  )
}

export default App
