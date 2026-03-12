import Navbar from './components/Navbar'
import Home from './components/Home'

import { MainContextProvide } from './context/MainContext'
import './App.css'

const App = () => (
  <MainContextProvide>
    <Navbar />
    <Home />
  </MainContextProvide>
)

export default App
