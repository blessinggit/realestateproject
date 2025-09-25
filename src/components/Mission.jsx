import React from 'react'
import { Link } from 'react-router-dom'
const Mission = () => {
  return (
    <div className='max-w-[1640px] m-auto w-full '>
      
      <div className='relative max-h-[620px] '>
        
        {/*overlay*/}
        <div className='absolute w-full h-full text-gray-200 max-h-[620px] bg-black/40 flex flex-col justify-center'>
          
          <div className='p-8 justify-center items-center bg-white/30 w-[70%] md:w-[60%] lg:w-[50%] m-auto rounded-lg'>
            <h2 className='font-extrabold p-5 font-georgia text-center text-2xl md:text-3xl lg:text-4xl'>NBO <span className='text-orange-200'>PROPERTIES</span></h2>
            <h4 className='font-semibold p-2 text-center md:text-lg lg:text-xl'>Looking to Buy a new property or Sell an 
              existing one? Real Homes provides an easy solution!
            </h4>
            <div className='flex justify-center items-center mt-3'>
              <Link to={'/property'}>
              <button className='border-2 border-orange-200 p-1.5 px-4 
              rounded-full hover:bg-orange-200 text-white hover:scale-105'>Book an Appointment!</button>
              </Link>
            </div>
          </div>
        </div>
        <img className='w-full h-[450px] md:h-[500px] lg:h-[620px] object-cover'
        src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg" alt="mission image" />
      </div>
    </div>
  )
}

export default Mission