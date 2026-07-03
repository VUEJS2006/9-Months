import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Passcode from './pages/Passcode'
import Dashboard from './pages/Dashboard'
import { Toaster, toast } from 'sonner'
import DatePage from './pages/Date'
import Birthday from './pages/Birthday'
import Gallery from './pages/Gallery'
import Dear from './pages/Dear'
const App = () => {
  return (

    <BrowserRouter>
      <Toaster position={'top-right'} richColors closeButton />
      <Routes>
        <Route path='/' element={<Passcode />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/date' element={<DatePage/>}/>
        <Route path='/birthday' element={<Birthday/>}/>
        <Route path='/gallery' element={<Gallery/>}/>
          <Route path='/dear' element={<Dear/>}/>
      </Routes>

    </BrowserRouter>
  )
}

export default App