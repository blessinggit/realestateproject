import React from 'react'
import { MdMarkEmailRead } from "react-icons/md";
import { Link } from 'react-router-dom';
import { RiLockPasswordFill } from "react-icons/ri";
import I3 from '../assets/I3.jpg'

const Login = () => {
    return (
        <div className='max-w-[1640px] mx-auto'>
            <div className='relative w-full h-[550px] inset-0'>
                <div className='absolute w-full h-full bg-black/60'></div>
                <img className='w-full h-full object-cover'
                    src={I3} alt=''
                />
                <div className='absolute inset-0 border-3  justify-center flex items-center'>
                    <div className='border-2 px-8 pt-8 pb-2 shadow-xl shadow-orange-100
                     bg-gray-200/30 border-orange-200/40'>
                        <h2 className='pt-3 text-center text-3xl lg:text-4xl font-bold font-georgia 
                          '>LOGIN</h2>
                        <hr className='w-15 lg:w-20 mb-4 mt-2 border-2 flex  mx-auto border-orange-200
                       ' />
                        <div className='grid gap-4 py-5'>
                            <div className='flex gap-4'>
                                <MdMarkEmailRead className='text-black/60' size={30} />
                                <input className='px-15 border-b-2 outline-none border-orange-200 py-1.5 lg:px-25 rounded-xl'
                                    placeholder='Email'
                                    type="text"
                                />
                            </div>
                            <div className='flex gap-5 pt-5'>
                                <RiLockPasswordFill className='text-black/60' size={30} />
                                <input className='px-15 border-b-2 outline-none border-orange-200 py-1.5 lg:px-25 rounded-xl'
                                    placeholder='Password'
                                    type="text"
                                />
                            </div>
                        </div>
                        <div className='text-center pt-4'>
                            <Link to={'/'}>
                                <button className='border-transparent bg-orange-100 py-2 px-7 
                                 font-semibold rounded-full'>
                                    Login
                                </button>
                            </Link>
                        </div>
                        <p className='text-center pt-3 text-[15px]'>
                            Don't have an Account yet ?
                            <Link to={'/signup'}>
                                <span className='pl-2 font-semibold text-[16px] cursor-pointer hover:text-orange-100'>
                                    Sign-Up
                                </span>
                            </Link>
                        </p>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Login