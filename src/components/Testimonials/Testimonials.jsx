import React from 'react'
// HEading import kerna bhul gaya tha me 
import Heading from "../../components/Heading/Heading"
import { TbCircleArrowLeft } from "react-icons/tb";
import { TbCircleArrowRight } from "react-icons/tb";
import Customer1 from "../../assets/WhatsApp Image 2026-03-01 at 15.06.14.jpeg"
import Customer2 from "../../assets/WhatsApp2 Image 2026-03-01 at 15.08.50.jpeg"
import Customer3 from "../../assets/WhatsApp Image3 2026-03-01 at 15.12.44.jpeg"
import Customer4 from "../../assets/customer4.jpg"
import Customer5 from "../../assets/customer5.jpg"
import { FaStar } from "react-icons/fa";
// Import Swiper React components

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';



// import required modules
import { Navigation } from 'swiper/modules';





function Testimonials() {

    // yeha isse render kerwana hai 





    return (




        <section>
            <div className='max-w-[1400px] px-10 mx-auto py-20 '>
                <Heading highlight="Customers" heading="Saying" />


                {/* Left Right Arrow */}
                <div className='py-5 flex justify-end gap-2 '>
                    <button className='  custom-prev   text-4xl cursor-pointer hover:bg-orange-300  rounded-lg '>
                        <TbCircleArrowLeft />
                    </button>
                    <button className=' custom-next  text-4xl cursor-pointer  hover:bg-orange-300 rounded-lg '>
                        < TbCircleArrowRight />

                    </button>
                </div>


                {/* Slide starts  */}
                <Swiper navigation={{

                    // yeha hamne custom classes banai hai jina hama upper vala left and right me dalana padega tab hi hamera arrow work kerange okey 
                    nextEl:".custom-next",
                    prevEl :".custom-prev"

                }} 
                
                // slides ko loop me chalena ke liye hame ye sab kerna padega okey 
                loop={true}

                // now yeha ham break points lenge ki kitna slides show kerwana hai uske liya 
                breakpoints={{
                    /// size of screen is 640  and is screen pe ek slide show keranai hai hame 
                    640:{slidesPerView:1 ,spaceBetween:20 },
                    768:{slidesPerView:2 ,spaceBetween:20 },
                    1024:{slidesPerView:3,  spaceBetween:20},
                }}

                // upper vala swiper navigation me changes kerna padega okey 
                modules={[Navigation]} className="mySwiper">


                    {
                        Review.map(item => {
                            return (



                                // cards // apna kudh ka slider use kerna ke liya parent div ko SwiperSlide ye kerna padta hai okey vey important 
                                <SwiperSlide className=' bg-zinc-100 rounded-xl p-8 relative z-0 '>

                                    <div className='flex gap-4 items-center'>
                                        <div className='w-16 h-16 rounded-full bg-red-500 outline-2 outline-orange-500 outline-offset-4 outline-dotted  overflow-hidden '>
                                            <img src={item.image} className='w-full h-full ' />
                                            {/* Parent div */}
                                        </div>
                                        <div className='text-xl font-semibold '>
                                            <h5>{item.name}</h5>
                                            <p>{item.profession}</p>
                                            <span>
                                                {Array.from({length : item.rating}, (_, index)=>{
                                                    <FaStar />

                                                })}

                                            </span>
                                        </div>
                                    </div>

                                    <div className='mt-10 min-h-[15vh]'>
                                        <p className='text-zinc-600 max-w-[300px]'>
                                           {item.para}
                                        </p>
                                    </div>
                                </SwiperSlide>

                                //


                            )
                        })
                    }




                </Swiper>




                


            </div>
        </section>
    )
}

export default Testimonials



// here we are going to make an array of okbject 

const Review = [
    {
        id: 1,
        name: 'Arpit Sharma ',
        profession: 'Engineering Student',
        rating: 5,
        para: 'Hii I Am Arpit  And Founder Of This Website.............   Here You Can Buy Things In Low Prices  . My Website Provides Fast And Secure Delivery Of Prodcuts On Time True And Safe .  ',
        image: Customer1,

    },

    {
        id: 2,
        name: 'Akshay Bansal',
        profession: 'Food Blogger',
        rating: 5,
        para: 'FreshBasket is my go-to store for all grocery needs. Their produce is always fresh, and the delivery is super fast. I love the user-friendly interface and variety of organic options!',
        image: Customer2,

    },

    {
        id: 3,
        name: 'Akash Bnair  ',
        profession: 'Chef',
        rating: 5,
        para: 'As a chef, quality ingredients are everything. FreshBasket consistently delivers the best vegetables, herbs, and pantry staples. Highly kjdbhbvhjbzxcbvhjb recommended!',
        image: Customer3,

    },

    {
        id: 4,
        name: 'Anshul ',
        profession: 'Model',
        rating: 5,
        para: 'Shopping online with FreshBasket has saved me so much time. I trust them for my family hjcbxhjvbhjcbxhjbvb dcxbvhjhcxbvbjh bcxhjvhjdsjxvhjbdcbxhjvb hjdf ',
        image: Customer4,

    },

    {
        id: 5,
        name: 'Abhay Bansal ',
        profession: 'Nutritionist',
        rating: 5,
        para: 'FreshBasket offers high-quality groceries at reasonable prices.dbskjxbvxv  zdsxvjhbdjcx  dxkjzbvbdsx dsjbxvgudihcx dsjxhb Their organic section is impressive, and their customer service is top-notch',
        image: Customer5,

    },

]


