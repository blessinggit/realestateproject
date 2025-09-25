import React from 'react'
import I1 from '../assets/I1.jpg'
import I2 from '../assets/I2.jpg'
import I3 from '../assets/I3.jpg'
import I4 from '../assets/I4.jpg'
import I5 from '../assets/I5.jpg'
import { AiOutlineSchedule } from "react-icons/ai";
import { useParams, Link } from 'react-router-dom';
import { houses } from '../data.js';
import { IoBedSharp } from "react-icons/io5";
import { FaBath } from "react-icons/fa6";
const images = [
    I1,
    I2,
    I3,
    I4,
    I5,
];
const PropertyHero = () => {
    const Item = ({ src, className = "" }) => (
        <div className={`relative  overflow-hidden  ${className}`}>
            <img src={src} alt="" className="h-full w-full object-cover" />
        </div>
    );

    const { id } = useParams();

    const property = houses.find((property) =>
        property.id === parseInt(id));

    return (
        <div className='max-w-[1640px] mx-auto'>
            {/*photogrid*/}
            <div className=" mx-auto max-w-[1640px]">
                <div className="grid grid-cols-3   auto-rows-[200px] lg:auto-row-[240px]">
                    {/* big hero image (2 rows, 7 cols on md+) */}
                    <Item src={images[0]} className=" col-span-3 hover:scale-105 row-span-1 lg:col-span-1 lg:row-span-2" />
                    {/* two on the right, stacked */}
                    <Item src={images[1]} className=" col-span-2 hover:scale-105 lg:col-span-1" />
                    <Item src={images[2]} className="lg:col-span-1 hover:scale-105" />
                    {/* bottom two */}
                    <Item src={images[3]} className=" col-span-1 hover:scale-105 lg:col-span-1" />
                    <Item src={images[4]} className=" col-span-2 hover:scale-105 lg:col-span-1" />
                </div>
            </div>
            {/*property heading*/}
            <div className='mx-auto my-15 max-w-[1200px] border border-transparent p-7 grid lg:grid-cols-2  shadow-2xl '>
                <div className='pl-4'>
                    <h1 className='text-3xl lg:text-4xl font-georgia font-bold'>{property.name}</h1>
                    <h2 className='text-xl pt-2 lg:text-2xl text-gray-600 font-semibold'>{property.country}</h2>
                    <div className='flex gap-7 pt-6'>
                        <p className='flex gap-2'><IoBedSharp size={23} />{property.beds} beds</p>
                        <p className='font-bold'>|</p>
                        <p className='flex gap-2'><FaBath size={21} />{property.baths} baths</p>
                    </div>
                </div>
                <div className='lg:text-end '>
                    <h2 className='p-4 text-3xl font-semibold text-orange-500'>{property.price}</h2>

                </div>
                <div className=' p-4'>
                    <Link to={`/property/${id}/schedule`}>
                        <button className='p-2 flex lg:items-end gap-3 font-semibold 
                         border-2 rounded-full border-orange-500 hover:bg-orange-500 duration-300'>
                            <AiOutlineSchedule size={25} />
                            Schedule-appointment
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default PropertyHero