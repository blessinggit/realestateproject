import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import PropertyPage from './pages/PropertyPage'
import AgentPage from './components/AgentLists'
import AgentDetails from './pages/AgentDetails'
import PropertyDetails from './pages/PropertyDetails'
import AppointmentPage from './pages/AppointmentPage'
import ContactUsPage from './pages/ContactUsPage'
import SignUpPage from './pages/SignUpPage'
import LoginPage from './pages/LoginPage'
import ServicesPage from './pages/ServicesPage'
const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/property' element={<PropertyPage />} />
        <Route path='/contactus' element={<ContactUsPage />} />
        <Route path='/agent' element={<AgentPage />} />
        <Route path='/agent/:id' element={<AgentDetails />} />
        <Route path='/property/:id' element={<PropertyDetails />} />
        <Route path='/property/:id/schedule' element={<AppointmentPage />} />
        <Route path='/signup' element={<SignUpPage />} />
        <Route path='/login' element={<LoginPage />} />
        <Route path='/service' element={<ServicesPage />} />
      </Routes>

    </div>
  )
}

export default App