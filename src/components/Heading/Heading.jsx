import React from 'react'

function Heading(props) {
  return (
   <div className=' w-fit mx-auto'>
                    {/* yeha  ye " w-fit mx-auto "    sab kerna ke alava ham ye bhi ker saktha hai ki ham h1 me sida text-centre use ker sakta tha okey  */}
                    <h2 className=' md:text-5xl text-3xl font-bold '>
                        <span className='text-orange-500'>{props.highlight}</span> {props.heading}
                    </h2>

                    <div className='md:w-52 w-32 h-1 ml-auto bg-orange-300'>

                    </div>

                </div>
  )
}

export default Heading
