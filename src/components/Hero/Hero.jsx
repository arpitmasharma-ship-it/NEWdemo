import React from 'react'
import Grocery from '../../assets/grocery.png'
import Button from '../Button/Button'


function Hero() {
    return (
        <section className=''>
            <div className='   max-w-[1400px] min-h-screen  mx-auto px-10 flex md:flex-row flex-col  items-center  md:gap-60 gap-20 pt-40 '>
                {/* min-h-screen is very important to understand okey  */}
                {/* Hero ZContent  */}
                <div >
                    <span className= '  md: bg-orange-100 text-orange-500 text-lg  px-5 py-2 rounded-full'>
                        Exports Best Quality...
                    </span>
                    <h1 className='md:text-7xl/20  text-5xl/14 font-bold'>
                        Tasty Organic <span className='text-orange-500'>Fruits</span> & <span className='text-orange-500'>Veggies</span> In Your City
                    </h1>

                    <p className='   text-zinc-600 text-lg  md:max-w-[500px]  max-w-[800px] mt-5 mb-5'>
                        {/* yaar ye bhoot important cheez hai yaar bacause isse ham lines me content ko bhikar  sakta hai "max-w-[500px]"  */}
                        Bred for a high content of beneficial substances. Our products are all fresh and healthy.
                    </p>

                    <Button content="Shop Now" />


                </div>




                {/* Hero Image */}
                <div className=' '>
                    <img src={Grocery} alt="" className='' />
                </div>


            </div>
        </section>
    )
}

export default Hero
