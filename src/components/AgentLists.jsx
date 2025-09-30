import React from 'react'
import { useState, useMemo } from 'react';
import { agents } from '../data.js'
import { Link } from 'react-router-dom';
import { IoEyeSharp } from "react-icons/io5";
import { VscDebugRestart } from "react-icons/vsc";
const AgentList = () => {
    const [name, setName] = useState("")

    const filteredName = useMemo(() => {
        const n = name.trim().toLowerCase();
        return agents.filter((a) => {
            const name = (a.name).toLowerCase();
            const okname = name.includes(n);
            return okname
        });
    }, [name])

    const reset = () => {
        setName("");
    }

    const toWaDigits = (num, cc = "234") => {
        const digits = String(num || "").replace(/\D/g, "");
        if (!digits) return "";
        if (digits.startsWith(cc)) return digits;
        if (digits.startsWith("0")) return cc + digits.slice(1);
        return digits;
    };


    return (
        <div className='max-w-[1640px] mx-auto pt-15'>
            <h1 className='font-extrabold text-center text-4xl  lg:text-5xl font-georgia'>AGENT-LISTINGS</h1>
            <hr className='w-70 md:w-85 lg:w-100 border-t-3 border-orange-200 my-2 flex items-center px-4 mx-auto' />
            <div className='max-w-[700px] py-3 mx-auto  flex flex-wrap items-center gap-3 justify-center shadow-2xl mt-10'>
                <input
                    type="text"
                    className=" border py-1 px-8 sm:px-19 text-center rounded-2xl border-orange-300 "
                    placeholder="Search by Name...."
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <button
                    onClick={reset}
                    className="ml-4"
                >
                    <VscDebugRestart size={25} className='text-orange-600 cursor-pointer' />
                </button>
            </div>
            {filteredName === 0 ? (
                <p className='text-center text-bold font-georgia text-3xl lg:text-4xl'>No properties found.</p>
            ) : (
                <div className='grid grid-cols-1  lg:grid-cols-2 gap-8 p-7'>
                    {filteredName.map((agent, id) => {

                        const mailSubject = encodeURIComponent("Property inquiry");
                        const mailBody = encodeURIComponent(`Hi ${agent.name}, I'm interested in your Properties.`);
                        const mailHref = `mailto:${agent.email}?subject=${mailSubject}&body=${mailBody}`;

                        const waNumber = toWaDigits(agent.whatsapp || agent.phone);
                        const waText = encodeURIComponent(`Hi ${agent.name}, I'm interested in your Properties.`);
                        const waHref = waNumber ? `https://wa.me/${waNumber}?text=${waText}` : "#";

                        const telHref = `tel:${String(agent.phone || "").replace(/[^\d+]/g, "")}`;
                        return (
                            <div className=' grid grid-cols-2   gap-6 bg-orange-100/60 
                            border-transparent shadow-2xl h-[230px] lg:h-[280px] overflow-hidden '
                                key={id} >
                                <div className='h-full relative overflow-hidden'>
                                    <img className='h-full rounded-r-4xl object-cover w-full'
                                        src={agent.image} alt='agentimage' />
                                    <div className='absolute inset-0 pt-4'>
                                        <span className='bg-orange-600/60 p-1 rounded-r-2xl font-semibold'>{agent.totalProperties}Properties</span>
                                    </div>

                                </div>
                                <div className='m-auto '>
                                    <h2 className='font-bold font-georgia text-3xl pb-4 '>{agent.name}</h2>
                                    <a href={waHref} target='_blank'
                                        className='font-semibold hover:opacity-80 flex gap-3 pt-2 cursor-pointer text-gray-700'>
                                        <img src='https://cdn-icons-png.flaticon.com/128/3670/3670051.png'
                                            alt='whatsapp-icon' className='w-[20px] h-[20px]' />
                                        {agent.phone}</a>
                                    <a href={mailHref}
                                        className='font-semibold hover:opacity-80 flex gap-3 pt-2  cursor-pointer text-gray-700'>
                                        <img src='https://cdn-icons-png.flaticon.com/128/5968/5968534.png'
                                            alt='gmail-icon' className='w-[20px] h-[20px]' />

                                        {agent.email}</a>
                                    <a href={telHref}
                                        className='font-semibold hover:opacity-80 flex gap-3 cursor-pointer pt-2 text-gray-700'>
                                        <img src='https://cdn-icons-png.flaticon.com/128/724/724664.png'
                                            alt='call-icon' className='w-[20px] h-[20px] ' />
                                        {agent.phone}
                                    </a>
                                    <div className='flex justify-center pt-2 my-auto'>
                                        <Link to={`/agent/${agent.id}`}>
                                            <button className='border-2 text-[12px] sm:text-sm py-1 px-2 gap-2 flex rounded-full
                                            hover:bg-orange-500 duration-300 border-orange-500'>
                                                <IoEyeSharp size={20} className='' />
                                                View Portfolio
                                            </button>
                                        </Link>
                                    </div>
                                </div>


                            </div>
                        )
                    })}
                </div>
            )
            }



        </div >
    )
}

export default AgentList