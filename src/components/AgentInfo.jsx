import React from 'react'
import { agents } from '../data.js'
import { FaLocationDot } from "react-icons/fa6";
import { useParams } from 'react-router-dom'

const AgentInfo = () => {
  const { id } = useParams()

  const toWaDigits = (num, cc = "234") => {
    const digits = String(num || "").replace(/\D/g, "");
    if (!digits) return "";
    if (digits.startsWith(cc)) return digits;
    if (digits.startsWith("0")) return cc + digits.slice(1);
    return digits;
  };



  const agent = agents.find((agent) => agent.id === parseInt(id))
  const mailSubject = encodeURIComponent("Property inquiry");
  const mailBody = encodeURIComponent(`Hi ${agent.name}, I'm interested in your Properties.`);
  const mailHref = `mailto:${agent.email}?subject=${mailSubject}&body=${mailBody}`;

  const waNumber = toWaDigits(agent.whatsapp || agent.phone);
  const waText = encodeURIComponent(`Hi ${agent.name}, I'm interested in your Properties.`);
  const waHref = waNumber ? `https://wa.me/${waNumber}?text=${waText}` : "#";
  const telHref = `tel:${String(agent.phone || "").replace(/[^\d+]/g, "")}`;
  return (
    <div className='max-w-[1640px]  px-7 py-10 mx-auto'>
      {/*image and name*/}
      <div className='grid sm:grid-cols-2 max-w-[1000px] mx-auto rounded-4xl h-full  w-full bg-orange-100/50 border-b-white shadow-2xl'>
        {/*image*/}

        <div className='h-full w-full relative '>
          <p className='absolute pt-7'>
            <span className='bg-orange-600/70 p-1 rounded-r-full'>{agent.totalProperties} Properties</span>
          </p>
          <img className='h-full w-full object-cover rounded-4xl overflow-hidden'
            src={agent.image} alt='agent-image' />
        </div>
        {/*name*/}
        <div className='m-auto mx-4 '>
          <h2 className='font-bold font-georgia text-4xl lg:text-6xl pb-4 '>{agent.name}</h2>
          <a href={waHref} target='_blank'
            className='font-semibold hover:opacity-80 flex gap-3 pt-2 cursor-pointer
             text-gray-500 text-lg'>
            <img src='https://cdn-icons-png.flaticon.com/128/3670/3670051.png'
              alt='whatsapp-icon' className='w-[23px] h-[25px]' />
            {agent.phone}</a>
          <a href={mailHref}
            className='font-semibold hover:opacity-80 flex gap-3 pt-2  cursor-pointer
             text-gray-500 text-lg'>
            <img src='https://cdn-icons-png.flaticon.com/128/5968/5968534.png'
              alt='gmail-icon' className='w-[22px] h-[24px]' />

            {agent.email}</a>
          <a href={telHref}
            className='font-semibold hover:opacity-80 flex gap-3 cursor-pointer pt-2
             text-gray-500 text-lg'>
            <img src='https://cdn-icons-png.flaticon.com/128/724/724664.png'
              alt='call-icon' className='w-[23px] h-[24px] ' />
            {agent.phone}
          </a>
          <p className='flex gap-3 pt-3 text-lg font-medium'> <FaLocationDot size={23} />{agent.address}</p>

        </div>
      </div>
      {/*description*/}
      <div className='max-w-[1010px] mt-10 p-4 mx-auto rounded-4xl w-full 
       bg-orange-100/50 border-b-white shadow-2xl'>
        <div className='px-4'> 
          <h2 className='font-serif font-extrabold text-xl  lg:text-2xl py-4'>DESCRIPTION</h2>
          <p className='text-gray-700 text-lg'>{agent.description}</p>
        </div>
      </div>
    </div>
  )
}

export default AgentInfo