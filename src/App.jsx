import { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Main from './components/Main'
import Footer from './components/Footer'
import Header from './components/Header'
import Profile from './Pages/Profile'
import Upgrade from './Pages/Upgrade'
import Missions from './Pages/Missions'
import Lucky from './Pages/Lucky'
import Daily from './Pages/Daily'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Header/>
    <Routes>
        <Route path='/' element={<Main/>}/>
        <Route path='/login' element={<Profile/>}/>
        <Route path='/upgrade' element={<Upgrade/>}/>
        <Route path='/misson' element={<Missions/>}/>
        <Route path='/lucky' element={<Lucky/>}/>
        <Route path='/daily' element={<Daily/>}/>
    </Routes>

    <Footer/>
    </>
  )
}

export default App
