import React from 'react'
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { Pagination, Navigation, Keyboard } from 'swiper/modules';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/keyboard';
import 'swiper/css';
const Hero = () => {
  return (
    <div className='max-w-[1640px] mx-auto  '>
      <Swiper
        spaceBetween={50}
        slidesPerView={1}
        navigation={{ prevEl: ".swiper-prev", nextEl: ".swiper-next" }}
        keyboard={{ enabled: true }}
        modules={[Pagination, Navigation, Keyboard]}
        pagination={{ clickable: true }}
        onSlideChange={() => console.log('slide change')}
        onSwiper={(swiper) => console.log(swiper)}
        className="mySwiper h-[380px] md:h-[400px] lg:h-[560px]"
      >
        <SwiperSlide>
          <div className='relative h-full'>
            {/*overlay*/}
            <div className='absolute w-full h-full text-gray-200  max-h-[560px]
            bg-black/50   pl-15 flex flex-col items-start  justify-center'>
              <p className='text-black font-semibold text-md md:text-xl'>Want to buy or rent home?</p>
              <h1 className='font-bold text-5xl md:text-6xl lg:text-7xl pb-2  '>YOUR<span className='pl-3 text-orange-200'>Dream</span></h1>
              <h1 className='font-bold text-5xl md:text-6xl lg:text-7xl pb-4 '><span className='pr-2 text-orange-200'>Home</span>AWAITS</h1>
              <Link to={'/property'}>
              <button className='p-2 border-2 ml-20 rounded-full
              bg-black border-orange-200 hover:bg-transparent hover:scale-105 duration-300 '>
                Book Appointment
              </button>
              </Link>
            </div>
            <img className='w-full h-full object-cover'
              src="https://images.pexels.com/photos/323772/pexels-photo-323772.jpeg" alt="Hero Image" />
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className='relative h-full'>
            {/*overlay*/}
            <div className='absolute w-full h-full text-gray-200  max-h-[560px]
            bg-black/50   pl-15 flex flex-col items-start  justify-center'>
              <p className='text-black font-semibold text-md md:text-xl'>Want to buy or rent home?</p>
              <h1 className='font-bold text-5xl md:text-6xl lg:text-7xl pb-2  '>INVEST<span className='pl-3 text-orange-200'>In</span></h1>
              <h1 className='font-bold text-5xl md:text-6xl lg:text-7xl pb-4 '><span className='pr-2 text-orange-200'>Better</span>LIVING</h1>
              <Link to={'/property'}>
                <button className='p-2 border-2 ml-20 rounded-full
              bg-black border-orange-200 hover:bg-transparent hover:scale-105 duration-300 '>Book Appointment</button>
              </Link>
            </div>
            <img className='w-full h-full object-cover'
              src="https://images.pexels.com/photos/2724748/pexels-photo-2724748.jpeg" alt="Hero Image" />
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className='relative h-full'>
            {/*overlay*/}
            <div className='absolute w-full h-full text-gray-200  max-h-[560px]
            bg-black/50   pl-15 flex flex-col items-start  justify-center'>
              <p className='text-black font-semibold text-md md:text-xl'>Want to buy or rent home?</p>
              <h1 className='font-bold text-5xl md:text-6xl lg:text-7xl pb-2  '>OWN<span className='pl-3 text-orange-200'>The</span></h1>
              <h1 className='font-bold text-5xl md:text-6xl lg:text-7xl pb-4 '><span className='pr-2 text-orange-200'>View</span>TODAY</h1>
              <Link to={'/property'}>
                <button className='p-2 border-2 ml-20 rounded-full
                  bg-black border-orange-200 hover:bg-transparent 
                  hover:scale-105 duration-300 '>
                  Book Appointment
                </button>
              </Link>
            </div>
            <img className='w-full h-full object-cover'
              src="https://images.pexels.com/photos/323776/pexels-photo-323776.jpeg" alt="Hero Image" />
          </div>
        </SwiperSlide>
        <button
          className="swiper-prev absolute left-2 top-1/2 -translate-y-1/2 
          z-50 grid h-10 w-10 place-items-center rounded-full
           bg-white/90 shadow hover:bg-stone-400"
          aria-label="Previous"
        >
          <FiChevronLeft />
        </button>
        <button
          className="swiper-next absolute right-2 top-1/2 -translate-y-1/2 
          z-50 grid h-10 w-10 place-items-center rounded-full
            bg-white/90 shadow  hover:bg-stone-400"
          aria-label="Next"
        >
          <FiChevronRight />
        </button>
      </Swiper>
    </div>
  )
}

export default Hero