import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import {Routes,Route} from 'react-router-dom'
import Register from './assets/Components/Register'
import Login from './assets/Components/Login'
import Home from './assets/Components/Home'
import './App.css'

function App() {


  return (
    <>
        <Routes>
          <Route path='/' element={<Register/>} />
          <Route path= '/login' element= {<Login/>}/>
          <Route path = '/home' element= {<Home/>}/>
        </Routes>
    </>
  )
}

export default App
