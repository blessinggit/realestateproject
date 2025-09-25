import React from 'react'
import { GrUserManager } from "react-icons/gr";
import { FaBuildingColumns } from "react-icons/fa6";
import { GiTakeMyMoney } from "react-icons/gi";

const ServicesBody = () => {
    return (
        <div className='max-w-[1640px] mx-auto'>
            <h2 className='pt-15 text-center text-3xl lg:text-4xl font-bold font-georgia 
               '>OUR SERVICES</h2>
            <hr className='w-15 lg:w-20 mb-4 mt-2 border-2 flex  mx-auto border-orange-200
               ' />
            <div className='mx-8 mt-10 mb-3 border-2 border-transparent shadow-2xl '>

                <div className='grid lg:grid-cols-3   gap-7 mx-auto justify-center p-6'>
                    <div className='bg-gradient-to-b
                     from-orange-200 from 30% to-gray-900 to 70% px-10 py-5'>
                        <GrUserManager size={70} className='text-orange-100' />
                        <h2 className='pt-4 px-4 pb-2 text-xl font-bold font-serif'>PROJECT-MANAGEMENT</h2>
                        <p className='p-4  text-orange-50 font-semibold font-georgia'>
                            We provide end-to-end care for your rental assets—maximizing
                            income while protecting value. NBO handles tenant screening and onboarding,
                            rent collection, maintenance coordination, routine inspections,
                            and clear monthly reporting.
                        </p>

                    </div>
                    <div className='bg-gradient-to-b
                     from-orange-200 from 30% to-gray-900 to 70% py-5 px-10'>
                        <FaBuildingColumns size={70} className='text-orange-100' />
                        <h2 className='pt-4 px-4 pb-2 text-xl font-bold font-serif'>PREMUIM-OFFER</h2>
                        <p className='p-4 text-orange-50 font-semibold font-georgia'>
                            Experience elevated living with NBO-Properties Premium Property Offer—handpicked
                            homes in prime locations, finished to luxury standards, and supported by
                            white-glove service. Enjoy flexible payment options, verified title,
                            professional property management,
                        </p>
                    </div >
                    <div className='bg-gradient-to-b
                     from-orange-200 from 30% to-gray-900 to 70% px-10 py-5'>
                        <GiTakeMyMoney size={70} className='text-orange-100' />
                        <h2 className='pt-4 px-4 pb-2 text-xl font-bold font-serif'>MONEY VALUATION</h2>
                        <p className='p-4 text-orange-50 font-semibold font-georgia'>
                            We deliver data-backed property valuations that reflect true market value
                            today—not guesses. Our team combines recent comparables, rental yields,
                            location trends, build quality, and legal checks to price your home
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ServicesBody