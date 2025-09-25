import React from 'react'
import { houses } from '../data.js'
import { IoBedSharp } from "react-icons/io5";
import { Link } from 'react-router-dom';
import { FaBath } from "react-icons/fa6";
import { motion } from 'framer-motion'

const Rents = () => {
    const toprent = houses
        .filter(h => h.type === 'rent')
        .slice(0, 3);
    console.log(toprent);

    return (
        <div className='py-10 pt-20 max-w-[1640px] m-auto px-4'>
            <motion.h2
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className='font-georgia text-center font-bold text-3xl md:text-4xl
              underline decoration-2 underline-offset-4  '>Latest For Rent</motion.h2>
            <div

                className=' p-7 py-10 grid grid-cols-1 shadow-2xl md:grid-cols-2 lg:grid-cols-3 gap-6'>
                {toprent.map((h) => (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.2 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.9 }}

                        key={h.id} className=' relative border shadow-2xl rounded-tr-4xl hover:scale-95 duration-300'>
                        <div className='absolute top-5 justify-between items-center flex left-4 right-4'>
                            <span className='bg-orange-600 px-4 text-white text-md font-semibold rounded-lg'>{h.type}</span>
                            <span className='bg-orange-200 px-4 text-md font-semibold rounded-lg'>{h.category}</span>
                        </div>
                        <img className='w-full h-[200px] object-cover rounded-tr-4xl rounded-bl-4xl'
                            src={h.image} alt={h.name} />
                        <div className='px-4 py-2 mx-auto '>
                            <h4 className='text-gray-600 font-serif font-semibold text-lg' >{h.country}</h4>
                            <h2 className='text-gray-800 font-bold font-georgia text-2xl md:font-extrabold'>{h.name}</h2>
                            <h3 className='text-orange-600 font-semibold text-lg'>{h.price}</h3>
                            <p className='font-semibold text-center'>{h.description}</p>
                            <div className='flex justify-between items-center py-3'>
                                <span className='flex gap-2 font-semibold'><IoBedSharp size={23} />{h.beds} Beds</span>
                                <span className='flex  gap-2 font-semibold'><FaBath size={21} />{h.baths} Baths</span>
                            </div>
                            <div className='flex justify-between items-center px-8'>
                                <Link to={`/property/${h.id}`}>
                                    <button className='border-2 p-1 border-orange-600 rounded-full px-4 hover:text-white
                                    hover:bg-orange-500 duration-300 bg-orange-200 '>
                                        Details
                                    </button>
                                </Link>
                                <Link to={`/property/${h.id}/schedule`}>
                                   <button className='border-2 p-1 border-orange-600 rounded-full px-4 hover:text-white
                                        hover:bg-orange-500 duration-300 bg-orange-200 '>
                                        Schedule
                                   </button>
                               </Link>
                           </div>
                       </div>
                    </motion.div>
                ))}
        </div>
        </div >
    )
}

export default Rents