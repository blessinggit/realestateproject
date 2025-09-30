import React from 'react'
import { useState } from 'react';
import { agents, houses } from '../data.js';
import { TiTick } from "react-icons/ti";
import { useParams } from 'react-router-dom';
const PropertyDetailsCard = () => {
    const [tab, setTab] = useState("about");

    const { id } = useParams();

    const house = houses.find((house) =>
        house.id === parseInt(id));

    const agent = agents.find(a => a.id === house.agentId);
    const baseBtn =
        "px-4 py-2 text-lg lg:text-xl font-bold font-georgia border-b-2 -mb-px focus:outline-none";
    const active = "border-orange-500 text-orange-600";
    const inactive = "border-transparent text-gray-500 hover:text-gray-700";
    return (
        <div className='grid grid-cols-3  gap-15 max-w-[1200px] mx-auto py-5 items-start'>
            {/*details,feature*/}
            <div className='col-span-3 mx-auto lg:col-span-2 w-full border py-2 border-transparent shadow-2xl'>
                <div className=' flex justify-between  items-center px-20'>
                    <button
                        className={`${baseBtn} ${tab === "about" ? active : inactive}`}
                        onClick={() => setTab("about")}
                        role='tab'
                        aria-selected={tab === "about"}>
                        Details
                    </button>
                    <button
                        className={`${baseBtn} ${tab === "features" ? active : inactive}`}
                        onClick={() => setTab("features")}
                        role='tab'
                        aria-selected={tab === "features"}>
                        Features
                    </button>
                </div>
                <hr className='border-t-2'></hr>
                <div className='py-6'>
                    {tab === "about" && (
                        <div>
                            <div className='px-10'>
                                <p className='font-serif font-semibold gap-3 flex text-lg lg:text-xl'>Property Type :<span className='text-gray-600 font-georgia'>{house.category}</span></p>
                                <p className='font-serif pt-2 font-semibold gap-3 flex text-lg lg:text-xl'>Property Status :<span className='text-gray-600 font-georgia'>{house.type}</span></p>
                                <p className='font-serif pt-2 font-semibold gap-3 flex text-lg lg:text-xl'>Property Price: <span className='text-gray-600 font-sans font-bold'>{house.price}</span></p>
                                <p className='font-serif pt-2 font-semibold gap-3 flex text-lg lg:text-xl'>Country :<span className='text-gray-600 font-georgia'>{house.country}</span></p>
                                <p className='font-serif pt-2 font-semibold gap-3 flex text-lg lg:text-xl'>Bedrooms :<span className='text-gray-600 '>{house.beds}</span></p>
                                <p className='font-serif pt-2 font-semibold gap-3 flex text-lg lg:text-xl'>Bathroom :<span className='text-gray-600 font-georgia'>{house.baths}</span></p>
                            </div>
                            <div className='px-6 py-3 '>
                                <h1 className='text-2xl font-semibold py-3 lg:text-3xl'>Property Description</h1>
                                <p className=' lg:text-lg font-medium'>{house.description}</p>
                            </div>
                        </div>
                    )}

                    {tab === "features" && (
                        <div>
                            <ul className='px-8'>
                                {house?.features?.map((feature, index) => (
                                    <li className='flex gap-3 pt-2 font-semibold text-lg lg:text-xl'
                                        key={index}><TiTick size={24} />{feature}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                </div>
            </div>
            {/*agent*/}
            <div className='col-span-2 lg:col-span-1  border border-transparent shadow-2xl'>
                <div className='px-2 py-5'>
                    <h1 className=' font-semibold text-xl font-georgia'>Agent Info</h1>
                    <hr className='w-20 lg:w-25 mx-3 border-t-3 border-orange-500 my-2' />
                    <div className='grid sm:flex py-5 gap-3'>
                        <img className=' w-40 rounded-full '
                            src={agent.image} alt='agent-image' />
                        <h2 className='justify-center items-center flex text-2xl font-bold'>{agent.name}</h2>
                    </div>
                    {/*email,phone*/}
                    <div className='px-8 py-4'>
                        <p className='text-gray-600 flex gap-3 font-semibold text-lg'>
                            <img src='https://cdn-icons-png.flaticon.com/128/5968/5968534.png' alt='gmail-icon' className='w-[23px] h-[25px] cursor-pointer' />
                            {agent.email}
                        </p>
                        <p className='text-gray-600 flex gap-3 pt-3 font-semibold text-lg'>
                            <img src='https://cdn-icons-png.flaticon.com/128/724/724664.png' alt='call-icon' className='w-[23px] h-[25px] cursor-pointer' />
                            {agent.phone}
                        </p>
                    </div>
                    {/*request*/}
                    <div>
                        <h1 className=' font-semibold text-xl text-center font-georgia'>Request Info</h1>
                        <hr className='w-20 lg:w-25  border-t-3 flex  mx-auto border-orange-500 my-2' />
                        <div className='py-4 grid mx-auto justify-center'>
                            <input className='border-2 w-50 lg:w-70 border-orange-200 p-2 rounded-xl '
                            placeholder='Your Name'
                             type="text" />
                            <input className='border-2  w-50 lg:w-70 mt-5 border-orange-200 p-2 rounded-xl '
                            placeholder='Email'
                             type="email" />
                            <input className='border-2  w-50 lg:w-70  mt-5  border-orange-200 p-2 rounded-xl '
                            placeholder='PhoneNumber'
                             type="text" />
                            <input className='border-2  w-50 lg:w-70 h-30  mt-5  border-orange-200 p-2 rounded-xl '
                            placeholder='Enter Your Request'
                             type="text" />
                        </div>
                    </div>
                    <div className='text-center'>
                        <button className='border-2 border-orange-200 bg-orange-500  py-1 px-8 rounded-full'>Submit</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PropertyDetailsCard