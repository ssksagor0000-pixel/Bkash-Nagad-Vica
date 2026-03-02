import './App.css'
import Home from './Components/Home/Home'
import Nagad from './Components/Nagad/Nagad'
import Bkash from './Components/BkashPayment/Bkash'
import Vica from './Components/Vica/Visa'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/bkash" element={<Bkash />} />
        <Route path="/nagad" element={<Nagad />} />
        <Route path="/vica" element={<Vica />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App