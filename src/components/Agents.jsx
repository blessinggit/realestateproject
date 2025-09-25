import React from 'react'
import { agents } from '../data.js'
import { Swiper, SwiperSlide } from 'swiper/react';
import { FiChevronLeft, FiChevronRight, } from "react-icons/fi";
import { SiGmail } from "react-icons/si";
import { Link } from 'react-router-dom';
import { IoCall, IoLogoWhatsapp } from "react-icons/io5";
import { Pagination, Navigation, Keyboard } from 'swiper/modules';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/keyboard';
import 'swiper/css';
const Agents = () => {
    return (
        <div className='pt-9 max-w-[1640px]  mx-auto '>

            <div className='relative h-[550px]  pb-17 w-full ' >
                <img className='w-full z-10 h-full insect-0 object-cover'
                    src='https://media.istockphoto.com/id/1406414052/photo/couple-man-deal-woman-contract-business-agent-agreement-estate-investment-consultant-meeting.jpg?b=1&s=612x612&w=0&k=20&c=RNepL43k-zehUd9tRVPHpFJyCwf4zY6vq0q-8nzLGYg='
                    alt='agent-bg' />
                <div className='absolute z-10 inset-0 bg-black/50'></div>
                <div className='absolute pt-5 inset-0 z-10 grid grid-cols-1 lg:grid-cols-2 justify-center items-center gap-10'>
                    {/*text*/}
                    <div className='pl-7 pt-9 bg-orange-100/35 mx-15 justify-center items-center rounded-2xl  '>
                        <h2 className='font-georgia text-center font-extrabold text-3xl 
                        underline decoration-orange-100 underline-offset-4 md:text-4xl
                        '>MEET <span className='text-orange-100'>OUR </span>AGENTS</h2>
                        <p className='text-center text:lg lg:text-xl font-semibold p-4'>Our agents are experienced professionals who are dedicated to
                            helping you find the perfect property</p>
                    </div>
                    {/*cards*/}
                    <div className='relative px-2 '>
                        <Swiper
                            spaceBetween={25}
                            slidesPerView={2}
                            navigation={{ prevEl: ".swiper-prev", nextEl: ".swiper-next" }}
                            keyboard={{ enabled: true }}
                            modules={[Pagination, Navigation, Keyboard]}
                            pagination={{ clickable: true }}
                            onSlideChange={() => console.log('slide change')}
                            onSwiper={(swiper) => console.log(swiper)}
                            className="mySwiper h-[230px]  md:h-[320px]"
                        >
                            {agents.map((agent) => (
                                <SwiperSlide key={agent.id}>
                                    <div className='h-full rounded-2xl overflow-hidden relative shadow 
                                     hover:scale-115 transition-transform   duration-300'>
                                        <img className='w-full h-full object-cover '
                                            src={agent.image} alt={agent.name} />
                                        <div className='absolute inset-0 bg-gradient-to-b from transparent via transparent to-black/40
                                    '></div>
                                        <div className='absolute inset-0 flex flex-col items-center 
                                    justify-center px-9 text-center translate-y-[70%] hover:translate-y-0
                                    transition-all duration-300 hover:bg-black/50 rounded-2xl '>
                                            <h2 className='pt-15 text-2xl text-white font-bold'>{agent.name}</h2>
                                            <div className='py-3 flex justify-center items-center gap-4 text-white'>
                                                <img src='https://cdn-icons-png.flaticon.com/128/5968/5968534.png' alt='gmail-icon' className='w-[20px] h-[20px] cursor-pointer' />
                                                <img src='https://cdn-icons-png.flaticon.com/128/3670/3670051.png' alt='whatsapp-icon' className='w-[20px] h-[20px] cursor-pointer' />
                                                <img src='https://cdn-icons-png.flaticon.com/128/724/724664.png' alt='call-icon' className='w-[20px] h-[20px] cursor-pointer' />

                                            </div>
                                            <Link to={`/agent/${agent.id}`}>
                                                <button className='rounded-full px-3 py-1 bg-transparent 
                                                border-2 border-orange-200 hover:bg-orange-200 duration-300 hover:text-black
                                                text-white'>View Portfolio
                                                </button>
                                            </Link>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))}

                        </Swiper>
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
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Agents