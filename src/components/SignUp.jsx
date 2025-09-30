import React from 'react'
import { MdMarkEmailRead } from "react-icons/md";
import { IoPersonSharp } from "react-icons/io5";
import { Link } from 'react-router-dom';
import { RiLockPasswordFill } from "react-icons/ri";
import I3 from '../assets/I3.jpg'

const SignUp = () => {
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
                          '>SIGNUP</h2>
                        <hr className='w-15 lg:w-20 mb-4 mt-2 border-2 flex  mx-auto border-orange-200
                       ' />
                        <div className='grid gap-4 py-5'>
                            <div className='flex gap-5 '>
                                <IoPersonSharp className='text-black/60' size={30} />
                                <input className='px-15 border-b-2 outline-none border-orange-200 py-1.5 lg:px-25 rounded-xl'
                                    placeholder='Full-Name'
                                    type="text"
                                />
                            </div>
                            <div className='flex gap-4 pt-2'>
                                <MdMarkEmailRead className='text-black/60' size={30} />
                                <input className='px-15 border-b-2 outline-none border-orange-200 py-1.5 lg:px-25 rounded-xl'
                                    placeholder='Email'
                                    type="text"
                                />
                            </div>
                            <div className='flex gap-5 pt-2'>
                                <RiLockPasswordFill className='text-black/60' size={30} />
                                <input className='px-15 border-b-2 outline-none border-orange-200 py-1.5 lg:px-25 rounded-xl'
                                    placeholder='Password'
                                    type="password"
                                />
                            </div>
                            <div className='flex gap-5 pt-2'>
                                <RiLockPasswordFill className='text-black/60' size={30} />
                                <input className='px-15 border-b-2 outline-none border-orange-200 py-1.5 lg:px-25 rounded-xl'
                                    placeholder='Confirm Password'
                                    type="password"
                                />
                            </div>
                        </div>
                        <div className='text-center pt-4'>
                            <button className='border-transparent bg-orange-100 py-2 px-7 
                            font-semibold rounded-full'>
                                Create Account
                            </button>
                        </div>
                        <p className='text-center pt-3 text-[15px]'>
                            Already have an account ?
                            <Link to={'/login'}>
                                <span className='pl-2 font-semibold text-[16px] cursor-pointer hover:text-orange-100'>
                                    Login
                                </span>
                            </Link>
                        </p>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default SignUp