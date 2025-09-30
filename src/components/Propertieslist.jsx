import React from 'react'
import { useMemo, useState } from 'react'
import { houses } from '../data.js'
import { IoBedSharp } from "react-icons/io5";
import { FaBath } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import { VscDebugRestart } from "react-icons/vsc";

const Propertieslist = () => {
    // text inputs
    const [locQuery, setLocQuery] = useState("");
    const [typeQuery, setTypeQuery] = useState("");
    const [categoryQuery, setCategoryQuery] = useState("");

    const filtered = useMemo(() => {
        const lq = locQuery.trim().toLowerCase();
        const tq = typeQuery.trim().toLowerCase();
        const cq = categoryQuery.trim().toLowerCase();
        return houses.filter((h) => {
            const loc = (h.country).toLowerCase();
            const cat = (h.category).toLowerCase();
            const con = (h.type).toLowerCase();
            const okLoc = loc.includes(lq);
            const okType = cat.includes(tq);
            const okCat = con.includes(cq);
            return okLoc && okType && okCat;
        });
    }, [locQuery, typeQuery, categoryQuery]);

    const reset = () => {
        setLocQuery("");
        setTypeQuery("");
        setCategoryQuery("");
    };

    return (
        <div className='pt-15 max-w-[1640px] mx-auto'>
            {/*header*/}
            <h1 className='font-extrabold text-center text-4xl md:text-5xl lg:text-6xl font-georgia
            '>PROPERTIES LISTING</h1>
            <hr className='w-70 md:w-85 lg:w-100 border-t-3 border-orange-200 my-2 flex items-center px-4 mx-auto' />
            {/*search bar*/}
            <div className='max-w-[1000px] mx-auto py-3   flex flex-wrap items-center gap-3 justify-center shadow-2xl mt-10'>
                <input
                    type="text"
                    list="locs"
                    className=" border py-1 text-center rounded-2xl border-orange-300 "
                    placeholder="Location(Nigeria..)"
                    value={locQuery}
                    onChange={(e) => setLocQuery(e.target.value)}
                />
                <input
                    type="text"
                    list="types"
                    className="border py-1 text-center rounded-2xl border-orange-300"
                    placeholder="Category (Bungalow..)"
                    value={typeQuery}
                    onChange={(e) => setTypeQuery(e.target.value)}
                />
                <input
                    type="text"
                    list="categories"
                    className="border py-1 text-center rounded-2xl border-orange-300"
                    placeholder="Status(Rent..)"
                    value={categoryQuery}
                    onChange={(e) => setCategoryQuery(e.target.value)}
                />
                <button
                    onClick={reset}
                    className="ml-4 "
                >
                    <VscDebugRestart size={25} className='text-orange-600 cursor-pointer' />
                </button>
            </div>
            {/*list of properties*/}
            <div className='pt-20 max-w-[1640px] mx-auto '>
                {filtered.length === 0 ? (
                    <p className='text-center text-bold font-georgia text-3xl lg:text-4xl'>No properties found.</p>
                ) : (
                    <div className=' p-7   grid grid-cols-1 shadow-2xl md:grid-cols-2 lg:grid-cols-3 gap-6'>
                        {filtered.map((h) => (
                            <div
                                key={h.id} className=' relative h-full  flex flex-col overflow-hidden border shadow-2xl rounded-tr-4xl hover:scale-95 duration-300'>
                                <div className='absolute top-5 justify-between items-center flex left-4 right-4'>
                                    <span className='bg-orange-600 px-4 text-white text-md font-semibold rounded-lg'>{h.type}</span>
                                    <span className='bg-orange-200 px-4 text-md font-semibold rounded-lg'>{h.category}</span>
                                </div>
                                <div className='h-[200px]'>
                                    <img className='w-full h-full inset-0 object-cover rounded-tr-4xl rounded-bl-4xl'
                                        src={h.image} alt={h.name} />
                                </div>
                                <div className=' flex flex-col flex-1 p-4 mx-auto '>
                                    <h4 className='text-gray-600 font-serif font-semibold text-lg' >{h.country}</h4>
                                    <h2 className='text-gray-800 font-bold font-georgia text-2xl md:font-extrabold'>{h.name}</h2>
                                    <h3 className='text-orange-600 font-semibold text-lg'>{h.price}</h3>
                                    <p className='font-semibold text-center mt-2 line-clamp-3'>{h.description}</p>
                                    <div className='flex justify-between items-center py-3'>
                                        <span className='flex gap-2 font-semibold'><IoBedSharp size={23} />{h.beds} Beds</span>
                                        <span className='flex  gap-2 font-semibold'><FaBath size={21} />{h.baths} Baths</span>
                                    </div>
                                    <div className='m-auto pt-4 grid grid-cols-2 gap-25 px-2'>
                                        <Link to={`/property/${h.id}`}>
                                            <button className='border-2 p-1 border-orange-600 rounded-full px-4 hover:text-white
                                            hover:bg-orange-500 duration-300 bg-orange-200 '>Details</button>
                                        </Link>
                                        <Link to={`/property/${h.id}/schedule`}>
                                            <button className='border-2 p-1 border-orange-600 rounded-full px-4 hover:text-white
                                          hover:bg-orange-500 duration-300 bg-orange-200 '>Schedule</button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

            </div>
        </div>
    )
}

export default Propertieslist