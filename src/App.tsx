import { Box } from '@mui/material'
import './App.css'
import MapboxMap from './Components/Map/MapboxMap'
import Sidebar from './Components/Sidebar/Sidebar'
import Header from './Components/Header/Header'
import Footer from './Components/Footer/Footer'
import { DataContent } from './Components/DataContent/DataContent'

function App() {

  return (
    <Box
      display='flex'
      flexDirection='column'
      height='100vh'
    >
      <Header />
      <Box className='main-content'>
        <Sidebar />
        <MapboxMap />
        <DataContent />
      </Box>
      <Footer />
    </Box>
  )
}

export default App
