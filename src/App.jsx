import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import LandingPage from './Components/LandingPage'
import RegisterPage from './Components/RegisterPage'
import './App.css'
import AdminPortal from './Components/Admin/AdminPortal'
const App = () => {
  return (
    <>
      <div className="app">
        <BrowserRouter>
          <Routes>
            <Route element={<LandingPage />} path="/" />
            <Route element={<RegisterPage />} path="/register" />
            <Route element={<AdminPortal />} path="/adminportal/*" />
          </Routes>
        </BrowserRouter>

      </div>
    </>
  )
}

export default App
