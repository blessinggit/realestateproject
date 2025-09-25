import React from 'react'
import Hero from '../components/Hero'
import Rents from '../components/Rents'
import Sales from '../components/sales'
import Mission from '../components/Mission'
import Agents from '../components/Agents'
import Footer from '../components/Footer'
const HomePage = () => {
  return (
    <div>
      <Hero />
      <Rents/>
      <Mission/>
      <Sales/>
      <Agents/>
      <Footer/>
    </div>
  )
}

export default HomePage