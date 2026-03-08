import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import AddEmployee from './pages/AddEmployee'
import EditEmployee from './pages/EditEmployee'
import EmployeDetail from './pages/EmployeDetail'
import Dashboard from './pages/Dashboard'


function App() {
  

  return (
    <>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>
         <Route path='/register' element={<Register/>}/>
         <Route path='/dashboard' element={<Dashboard/>}/>
          <Route path='/add' element={<AddEmployee/>}/>
          <Route path="/edit/:id" element={<EditEmployee/>} />
            <Route path='/employee/:id' element={<EmployeDetail/>}/>

      </Routes>
    </>
  )

}

export default App
