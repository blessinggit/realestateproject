import React from 'react'
import { useParams } from 'react-router-dom'
import { Link } from 'react-router-dom';
import { houses } from '../data.js';
const Appointmentcard = () => {
    const { id } = useParams();

    const house = houses.find((house) =>
        house.id === parseInt(id));
    return (
        <div className='py-10 px-6'>
            <div className='max-w-[1000px] border-transparent shadow-2xl p-6  mx-auto'>
                <h2 className='pt-6 text-center text-2xl font-bold font-georgia 
                lg:text-3xl'>Schedule Your Appointment</h2>
                <hr className='w-40 lg:w-45 mb-7 mt-2 border-2 flex  mx-auto border-orange-500
                 ' />
                <div className='lg:flex lg:justify-between px-4 '>
                    <p className='text-lg lg:text-xl p-1 font-semibold '>Property-Name :<span className='pl-2 text-gray-500'>{house.name}</span></p>
                    <p className='text-lg lg:text-xl p-1 font-semibold '>Property-Price :<span className='pl-2 text-gray-500'>{house.price}</span></p>
                </div>
                <div className='grid gap-5 md:flex items-center justify-center mx-auto pt-6'>
                    <input className='text-center mr-6 border-2  border-orange-200 p-1.5 w-70 lg:w-90 rounded-xl'
                        placeholder='Enter Your Name'
                        type="text" />
                    <input className='text-center border-2  border-orange-200 p-1.5 w-70 lg:w-90 rounded-xl'
                        placeholder='Enter Your Email'
                        type="email" />
                </div>
                <div className='grid gap-5 md:flex items-center justify-center mx-auto pt-7'>
                    <input className='text-center mr-6 border-2  border-orange-200 p-1.5 w-70 lg:w-90 rounded-xl'
                        placeholder='Enter Your Phone-Number'
                        type="text" />
                    <input className='text-center border-2  border-orange-200 p-1.5 w-70 lg:w-90 rounded-xl'
                        placeholder='Enter Your Name'
                        type="date" />
                </div>
                <div className=' flex items-center justify-center mx-auto pt-7'>
                    <input className='text-center mx-6 border-2 border-orange-200 p-1.5 w-150 lg:w-180 h-30  rounded-xl'
                        placeholder='Your Message and Available time'
                        type="text" />

                </div>
                <div className='text-center pt-7'>
                    <Link to={'/property'}>
                        <button className='border-2 border-orange-300 bg-orange-500 font-semibold
                        py-1 px-8 rounded-full'>Submit</button>
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Appointmentcard