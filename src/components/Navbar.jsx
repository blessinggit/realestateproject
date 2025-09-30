import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { IoMenu } from "react-icons/io5";
import { IoIosClose } from "react-icons/io";
import { FaHome, FaInfoCircle } from "react-icons/fa";
import { RiAccountPinCircleFill } from "react-icons/ri";
import { BsFillBuildingsFill } from "react-icons/bs";
import { SiTransmission } from "react-icons/si";

const Navbar = () => {
  const [nav, setNav] = useState(false);
  return (
    <div className='flex items-center max-w-[1640px] mx-auto justify-between px-10 py-3 bg-gradient-to-b
     from-orange-200 from 30% to-gray-900 to 70%'>
      {/*Logo*/}
      <Link to='/'>
        <div className='flex gap-5 items-center '>
          <img src='data:image/webp;base64,UklGRm4JAABXRUJQVlA4IGIJAABwMgCdASrgAPsAPp1KoE0lo6MiIzOpULATiWlu4XCBG+wx/x/a7/kemK9BS1rEv34/f8Jfx51AvxH+V/4/eqQAflX9S/4nqezEcgDgPqAHky/0P6/ebv84/yX/o/1XwE/zH+4elv67/2n9j/9Yv/CMHzsfvnY/fOx++dj987H752P3zsfvnY/fOx++diEPFzid2D5bL/d6S+6SeUiumJEJ2P1ZIBIt3NgScn+c8rTdRcTdM2u/A75+lbqz/ozey2L9aCIHdglR9Q7NVkPtYDL8mOnex2hvecGIAjrFRz86b85MpKbz9CYsuyvXCRtf6rYYwx2IC1RoFzx76FvdSTnWFW4iW6MZLYv1l9xarWfj3iFIGE8ObU0LTKK/mbaF6IqRS2PUYnzSHH2E5nVY1xGnWDKByJOVyINOB+v+c7sU3EMF6wGZJ5O2GO0CGDTHVrBzTtUzBo9ggozGJyb9o1cfoV/9m8wPvApgPHuhE4qtYQjqo0+AdSmcj6yRCssUNYQkNsX752P3zsfvnY/fOx++dj987H752P3zsfqAAP7+ynfYAAGqat/dtqsIJkuXrP2rRgdpZWH83rYyAHBG7YAbbSnooSWSuZf7HTJ0TDLKkxTMtjVnhRRpHAltZ4ks1HNvsw1Rtpfp4kCGpyJ2vpnoMCh8lTdg59fV7P9XH0XIstxtshj0khYkpfs6Aa8jpGB2+P5yO4zHRY8m1m98f1omAm8dh9/tp7xxhz0IbFGUT8DA5LvrC2V+Ggj+SrVb5D1GjNV3Bmew9zSFfGv/nlv7aA19H/saFOap/TKyDaE7b1rx3QwbS5Ma70SbeJSz8/+cDkMr+Zi5IQ6f7On6y54d8/1fxHiBcfpmF2zuWdSqbRIfuMH+4UcmVOVjmHQAo2CflI8bwhZNUdUqnGlaXGnqVYpjVN6xDxYvbhHn1wE9P3hn4OgDlQCFvUF3IMpMQH+mOkUR1BsrJNL1iAR9MZ+zuey/NbaoZI6CAXv8hozsrcW1qFkJ1LOVbRIRtRMKPPex3jaKJA/q6OCnlciUzjwUGVmdNpVwuJmLT1XPyb3su0ROcfafYPjTYnuJQ7s9sAg74ZZcCkxIazeo7aGPfG6BAWcEjVfb6LrSXTuiadPhEv+sHTcQEbMvJqFEcLJdB0ggN8sy/z8ZA8mMJ9PCFv2ePGaD26yrFwtfZfvzGChJTh2RoLN5LaXJ0CbWp/LQdTBxLp3S2w6NkzoUAdsDezzR2BcV0NpmMb0Eoy6HUJ3bBFJGiWukhYKFKubcRzHdb/+n9MB/6oUrsGcLgbw+DGK8KNKEzAUR1SzQWZv7R82swDbmli6n/0dCBeLjM5sRmq7gX85iTvOResSoqZrihHvUhfjZ0kxoaVsGWeILFcB5AnCU7hyJ9XdIoYfMhOrDu62Wer0tOu3GmVmT7/8R8lF3//kw5/bSx6CVYu/EnPz0SRvFuaD3t3GebJ2fPC7G22x5K3O8nD4ySwz+Zx2X+96bTGCZOGsQE3yTRq53/S+GQn/Tuz1sVIoKBKMP/0BK8OIMfWUciMTLG2IMfRTHCy95fzI9C3gyOlC8ODZnfqW/ii0iUIc5llhSzeOwcEzUvLZtztAzapx+v+a4gKV2mzr960Wygc6SupLxOOERPA7Sv8baUC6juCm9tmy3utwVh/0DwL+2pOf6Jl9mTUoAjtr6Y20ZDtwrJn//VNgf+vqm5CRZx2mtM2uVdCYeyGggJeNUHe0w/dyiHlJVoQQsr9ref+wAeCVlx5JH9wmbKVUPu0I95ASeOxyRaR96ynjBRaYWBhNjXOtB/mCA3FWIQC09qLqBl+O1kE31bQANlZghkMOdQI2dYMbEI9DlCDCMrQhdDP9hmWEC4xsrM0+4qi0ERXSHCmu2ovJlGw3Yr0JHbe95A/lSnnxGef5FT7SOa7t0l2C9aW07tLCTSBPwtwI+zT7aboSZgWPufzWyg7cGG89MXtTJc9tdCi3JNybWM//EjqXYxBRzcBStIrhUeje/AI7SEG+9+Mibeb/lYB62Ufvt9RRJTKLbBCAIrZ/YkE7uHdYVk13BHlgN7kyl2fyi0OkIUDKfeWi/cDyu138D/+nKW4wqPZzYjBPACIGYECw28Ha4cKcDw3OzRrivjlwFaaVsv7XM7UcIA3lKRVPVn9SsFri5b99oQGyxmf8AU/ANYjCbpPZKGWM0u02KFKowKaUw/QjTxUEsoWNsLdMq1QM2Z18lWEbEXtJQuN7vSCb6tifeQArILk9/FxfMk/Gtf9BbpUIx4gp2xG74vO3xZFJE7aDcEAE/yxzWU4qNr3+L1up3155DUe2g4xRg07nl1nU2UDjIcmT5ZXpb4o99ZKi+MxZyiTLUlYbKN4mmPjCIflwsaOhsfDvoL0eQE27O/G7QQ8Rz91pF5sIaDBzTYDTBFLA2htSZwQxDq2BEohy76lkLoimAy2W+xLE8PbsNRYN7D1qY8I3+6byX9O1KS5sVZZkzbRR8jG3i5MO44ztRrefIs17RQhED7m1LD+zJiqitIaIyTcyMRvX8Z1ltCPIjvUfY6X6QWj5armMEjC+tiI0vnvDEh0TDfKtRN5SVXHkLN5HuVZy8/pMwwwqtEu3rQtKnHXYKd5eyrtp60nOoQ6JFklCgCO/DVCO8V4pvS3fnnkQKdhnFE4EzTHZ0g7DK1oCmCx6v/aTYSHv1UACLhQjgf12UIwox+Kvqy+Y6SKpmAFM39wMG+4jbcI4Av/if0z49seTfPet5Pxg0lMHj6kiLA9qFyBBK7E0nDR5j/OP4rXQ24PPSPwm2V686a4by+zwPIpk7P9pfQzJq/p6IUGiY8gAPUGFz8Tcpd1zTBcBFpCUWC4AULEnidczjnu0OMlu3Bx0NeLeSMZx1mjTDy8aUnb69PayFO8e5n4F3PITrOo+5s/KGPV19Z8J1UMtoQY/ScF2jb82Sms7VruOvJ+wDEZrTQ2R8hO8PvnELn2UMvI1HeneJfWJR85wZ+dVGHhMl43TWNLHi5Is6xmt/z7ZAMYEJjRHhXcPPvpvtCsHuhiWwApRyJnFVH8FrywdJ2cmmKUZ1onFX04DSBq5buMR/Ew7h1roMr/bw5bgxFFumg0bxJE0cui6K7x/0zXkDMa7Hcmz6HF4xEOO1BeA0iqV/iP97JJGyzs0iaEeqGV+I+utBCEElycnG21GGsNHy1RYdDHgDA5ZA64M6xAAAAA=='
            alt='logo-image' className='w-full h-11 object-cover rounded-full'
          />
          <h2 className='text-2xl text-gray-200  sm:text-2xl md:text-3xl lg:text-3xl font-bold font-georgia flex '>NBO-<span>Properties</span></h2>
        </div>
      </Link>
      {/*NavLink desktop*/}
      <div>
        <ul className=' space-x-8 font-bold text-gray-200 hidden lg:flex'>
          <Link to='/'>
            <li onClick={() => setNav(!nav)} className=' hover:text-black hover:scale-125 duration-300 cursor-pointer'>Home</li>
          </Link>
          <Link to='/property'>
            <li onClick={() => setNav(!nav)} className=' hover:text-black hover:scale-105 duration-300 cursor-pointer'>Properties</li>
          </Link>
          <Link to='/agent'>
            <li onClick={() => setNav(!nav)} className=' hover:text-black hover:scale-125 duration-300 cursor-pointer'>Agents</li>
          </Link>
          <Link to={'/service'}>
            <li onClick={() => setNav(!nav)} className=' hover:text-black hover:scale-125 duration-300 cursor-pointer'>Services</li>
          </Link>
        </ul>
      </div>

      {/*Button*/}
      <div className='border-orange-100 border-2 hidden lg:flex rounded-2xl'>
        <Link to={'/contactus'}>
          <button className='hover:bg-orange-200 duration-200  px-2 rounded-2xl'>
            Contact Us
          </button>
        </Link>
      </div>

      {/*login*/}
      <div className=' hidden lg:flex '>
        <Link to={'/login'}>
          <p className=''>
            <RiAccountPinCircleFill className='text-white cursor-pointer' size={28} />
          </p>
        </Link>
      </div>

      <div>
        <IoMenu size={30} onClick={() => setNav(!nav)} className='text-gray-200   lg:hidden cursor-pointer' />
      </div>
      {/*mobile menu
            -overlay*/}
      {nav ? <div className='bg-black/50 fixed w-full text-end h-screen z-10 top-0 lg:hidden
            left-0'></div> : ''
      }
      {/*NavLink mobile*/}
      <div className={nav ? 'fixed top-0 right-0 w-[250px]  rounded-bl-full h-screen z-10 bg-orange-200/90 lg:hidden' : 'hidden '}>

        <IoIosClose onClick={() => setNav(!nav)} size={40} className='absolute right-4 top-4 cursor-pointer' />
        <nav className='text-center p-8 justify-center'>
          <ul className='flex flex-col text-black py-10'>
            <Link to='/'>
              <li onClick={() => setNav(!nav)} className='p-6 text-2xl  hover:text-gray-400 duration-200 cursor-pointer font-semibold flex gap-2'>
                <FaHome size={28} />
                Home
              </li>
            </Link>
            <Link to='/property'>
              <li onClick={() => setNav(!nav)} className='p-6 text-2xl  hover:text-gray-400 duration-200 cursor-pointer font-semibold flex gap-2'>
                <BsFillBuildingsFill size={35} />
                Properties
              </li>
            </Link>
            <Link to='/agent'>
              <li onClick={() => setNav(!nav)} className='p-6 text-2xl  hover:text-gray-400 duration-200 cursor-pointer font-semibold flex gap-2'>
                <FaInfoCircle size={28} />
                Agents
              </li>
            </Link>
            <Link to={'/service'}>
              <li onClick={() => setNav(!nav)} className='p-6 text-2xl  hover:text-gray-400 duration-200 cursor-pointer font-semibold flex gap-2'>
                <SiTransmission size={26} />
                Services
              </li>
            </Link>
             <Link to={'/login'}>
              <li onClick={() => setNav(!nav)} className='p-6 text-2xl  hover:text-gray-400 duration-200 cursor-pointer font-semibold flex gap-2'>
                 <RiAccountPinCircleFill className=' cursor-pointer' size={28} />
                Account
              </li>
            </Link>
          </ul>
        </nav>
      </div>

    </div>
  )
}

export default Navbar