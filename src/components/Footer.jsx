import React from 'react'

const Footer = () => {
  return (
    <div className='bg-gradient-to-b max-w-[1640px] mx-auto
     from-orange-200 from 30% to-gray-900 to 70% text-black flex flex-col 
     items-center gap-5 px-8 pt-10 pb-3'>
      <div className='w-full max-w-[1640px] grid grid-cols-1 md:grid-cols-3 gap-15 text-left'>
        <div className='flex flex-col gap-5'>
          <h2 className='text-2xl font-semibold font-georgia'>NBO Properties</h2>
          <p className='text-base leading-relaxed'>Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Debitis voluptas optio facere, explicabo libero dolorum laborum doloremque sint repellat ut enim exercitationem sequi
            beatae ad harum ipsum perferendis. Incidunt,
            sed!
          </p>
          <div className='flex items-center gap-4 mt-3'>
            <img src='https://cdn-icons-png.flaticon.com/128/5968/5968534.png' alt='gmail-icon' className='w-[15px] h-[18px] cursor-pointer' />
            <img src='https://cdn-icons-png.flaticon.com/128/3670/3670051.png' alt='whatsapp-icon' className='w-[16px] h-[18px] cursor-pointer' />
            <img src='https://cdn-icons-png.flaticon.com/128/724/724664.png' alt='call-icon' className='w-[16px] h-[18px] cursor-pointer' />

          </div>
        </div>
        <div className='flex flex-col gap-5'>
          <h2 className='text-2xl font-semibold font-georgia'>COMPANY</h2>
          <ul className='spec-y-2 text-base'>
            <li>Home</li>
            <li>About Us</li>
            <li>Services</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
        <div className='flex flex-col gap-5'>
          <h2 className='text-2xl font-semibold font-georgia'>GET IN TOUCH</h2>
          <ul className='spec-y-2 text-base'>
            <li>Phone: +234 905 724 7888</li>
            <li>Email: nwekeblessing06@gmail.com</li>
            <li>Address: Iba housing Estate,ojo,lagos</li>
          </ul>
        </div>
      </div>
<hr className='w-full border-t-2 border-b-gray-600 my-2 max-w-[1640px]'/>
      <div className='text-center text-base  text-orange-200'>
        <p>Copyright @2025 NBO Properties</p>
      </div>
    </div>
  )
}

export default Footer