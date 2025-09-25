import React from 'react'
import { MdContactPhone } from "react-icons/md";
import I2 from '../assets/I2.jpg'
const ContactusHero = () => {
    return (
        <div className='max-w-[1640px] mx-auto'>
            <div className=' relative h-[400px] lg:h-[450px]'>
                <div className='absolute inset-0 bg-black/50 h-full'></div>
                <img className='w-full h-full object-cover'
                    src={I2} alt='' />
                <div className='absolute inset-0 flex items-center px-8'>
                    <div>
                        <h2 className='font-extrabold flex gap-3 text-orange-200/80 text-3xl font-georgia
                         lg:text-4xl'>
                            <MdContactPhone/>Contact Us!!!
                        </h2>
                        <p className='text-white text-xl pt-2 text-center font-sans font-medium'>--Always at your service--</p>
                    </div>


                </div>
            </div>

        </div >
    )
}

export default ContactusHero