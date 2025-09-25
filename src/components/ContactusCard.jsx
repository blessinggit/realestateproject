import React from 'react'
import { IoMdContact } from "react-icons/io";
import { MdMarkEmailRead } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";

const ContactusCard = () => {
    return (
        <div className='max-w-[1640px] mx-auto'>
            <div className='p-15 max-w-[1000px] '>
                <div className='mx-auto grid grid-cols-1 lg:grid-cols-2 '>
                    <div className='w-full h-[350px]'>
                        <img className='w-full h-full rounded-4xl object-cover'
                            src='https://www.casindo.co.id/wp-content/uploads/2022/03/Mask-Group-5-1.jpg' alt='' />
                    </div>
                    <div className='lg:px-10 mx-auto'>
                        <h2 className='pt-3 text-center text-2xl font-bold font-georgia 
                          lg:text-3xl'>Contact Us</h2>
                        <hr className='w-25 lg:w-30 mb-4 mt-2 border-2 flex  mx-auto border-orange-500
                       ' />
                        <div className=' grid gap-6 lg:flex  mx-auto pt-6'>
                            <div className='flex gap-3 px-3'>
                                <IoMdContact className='text-orange-500' size={30} />
                                <input className='px-10 border-b-2 outline-none border-orange-200 py-1.5  lg:px-15  rounded-xl'
                                    placeholder='Enter Your Name'
                                    type="text" >
                                </input>
                            </div>

                            <div className='flex gap-3 px-3'>
                                <MdMarkEmailRead className='text-orange-500' size={27} />
                                <input className='border-b-2  px-10 outline-none border-orange-200 py-1.5  lg:px-15  rounded-xl'
                                    placeholder='Enter Your Email'
                                    type="email" >
                                </input>
                            </div>

                        </div>
                        <div className=' grid gap-5  mx-auto pt-7'>
                            <div className='flex gap-3 px-3'>
                                <FaPhoneAlt className='text-orange-500' size={25} />
                                <input className='border-b-2 px-10 outline-none border-orange-200 py-1.5  lg:px-15  rounded-xl'
                                    placeholder='Enter Your PhoneNumber'
                                    type="text" >
                                </input>
                            </div>
                            <div className='flex items center justify-center my-7'>
                                <input className='border-b-2 px-15 outline-none border-orange-200 py-10  lg:px-40  rounded-xl'
                                    placeholder='Write your message here'
                                    type="text" >
                                </input>
                            </div>
                        </div>
                        <div className='text-center pt-7'>
                            <button className='border-1 border-orange-300 bg-orange-500 font-semibold
                             py-2 px-10 rounded-full'>Submit</button>

                        </div>


                    </div>
                </div>
            </div>
        </div>
    )
}

export default ContactusCard