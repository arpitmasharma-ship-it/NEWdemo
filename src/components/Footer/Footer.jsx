import React from 'react'

function Footer() {
    return (
        <footer className='bg-zinc-100 md:py-5 py-1'>
            <div className='max-w-[1400px] mx-auto px-10 flex md:flex-row  flex-col md:gap-40 gap-4 '>

                <div>
                    <a href="#" className='text-3xl font-bold' >
                        Gr<span className='text-orange-500 uppercase '>O</span>cify
                    </a>

                    <p className='text-zinc-600 md:mt-6 max-w-[350px]'>
                        Bred for a high content of beneficial substances. Our products are all fresh and healthy.
                    </p>

                    <p className='md:mt-6 text-zinc-800'>
                        2025 &copy; All Rights Reserved
                    </p>
                </div>

                {/* company  */}
                <ul className='flex flex-col  md:gap-6 gap-1'>
                    <li>
                        <h5 className='text-zinc-800 text-2xl'>Company</h5>
                    </li>
                   <div className='flex md:flex-col flex-row gap-5'>
                     <li>
                        <a href="#" className='hover:text-orange-500 text-zinc-800  mt-6'>About</a>
                    </li>
                    <li>
                        <a href="#" className='hover:text-orange-500  text-zinc-800 mt-6' >FAQ</a>
                    </li>
                   </div>

                </ul>

                {/* Support */}
                <ul className='flex flex-col md:gap-6 gap-1' >
                    <li>
                        <h5 className='text-zinc-800 text-2xl'>Support</h5>
                    </li>
                   
                   <div className='flex md:flex-col flex-row gap-5'>
                     <li>
                        <a href="#" className='hover:text-orange-500 text-zinc-800  mt-6'>Support Center</a>
                    </li>
                    <li>
                        <a href="#" className='hover:text-orange-500  text-zinc-800 mt-6' >Feedback</a>
                    </li>
                    <li>
                        <a href="#" className='hover:text-orange-500  text-zinc-800 mt-6' >Contact Us</a>
                    </li>
                   </div>

                </ul>

                {/* Stay Connected  */}
                <ul className='flex flex-col md:gap-6 gap-1'>
                    <li>
                        <h5 className='text-zinc-800 text-2xl'>Stay Connected </h5>
                    </li>
                   
                   <div className='flex md:flex-col flex-row gap-5'>
                     <li>
                        <a href="#" className='hover:text-orange-500 text-zinc-800  mt-6'>Support Center</a>
                    </li>
                    <li>
                        <a href="#" className='hover:text-orange-500  text-zinc-800 mt-6' >Questions Or Feedback ?</a>
                    </li>
                   </div>


                <div className='bg-gradient-to-b from-orange-400 to-orange-700 rounded-lg  md:text-xl text-xs p-2 border-0  text-white  '>
                    <input type="email" placeholder='Email Address...' name='email' id='email' autoComplete='off' className='flex-1  md:h-[5vh] px-3 focus:outline-0 ' />
                </div>

                </ul>





            </div>

        </footer>
    )
}

export default Footer
