import React from 'react'
import { FaHeart, FaPlus } from 'react-icons/fa6'
import Button from '../Button/Button'  // yeha button import nai kiya jsike vajase 1 hr 30 min waste ho gaya 
function Cards({ image , name , price , }) {
    return (
        <div className='bg-zinc-100 p-4  rounded-xl  '>

            {/* Card Icons */}
            <div className='flex justify-between'>
                <span className='text-3xl text-zinc-300'>
                    <FaHeart />
                </span>
                <button  className='bg-gradient-to-b from-orange-400 to-orange-500 text-white text-xl px-4 py-3 rounded-lg'     >
                    <FaPlus />
                </button>
            </div>

            {/* Card Image  */}

            <div className='w-full bg-orange-100 rounded-4xl p-1 mt-2'>
                <img src={image} alt="" />
            </div>

            {/* Card Content  */}

            <div className='text-center'>
                <h3 className='text-2xl font-semibold'>
                  {name }
                </h3>
                <p  className='text-2xl font-bold mt-4 mb-3' >$  { price.toFixed(2) }</p> {/* here toFixed(2) is important okey  */}
                <Button content="Shop Now" />
            </div>


        </div>
    )
}

export default Cards
