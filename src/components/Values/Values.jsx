import React from 'react'
// my mistake is ki mena heading ko to import hi nai kiya tha yaar my big mistake is this 
import Heading from '../Heading/Heading'
import { FaHeart } from "react-icons/fa6";
import { FaLeaf, FaShieldAlt } from 'react-icons/fa';
import basketveg from "../../assets/basket-full-vegetables.png"

function Values() {

    const leftValues = value.slice(0,2).map(item=>{
        /* Use of slice is very important here becaue hame left me  2  hi chaiye tha but abhi vaha 4 aa raha hai to uske liya hame yeha slice use kerna pada okey  */
        return(

            <div  key={item.id} className='flex flex-row-reverse gap-5 '>
                {/* Flex-row-reverse is imp see it my own okey */}
                <div>
                    <span className=' flex justify-center items-center  bg-gradient-to-b from-orange-400 to-orange-500 md:w-15 w-10  md:h-15 h-10  rounded-full md:text-3xl text-xl text-white'>
                        {/* Here flex justif centre and items centre is very important to note that okey keep this thing in mind okey  */}
                        {item.icon}
                    </span>
                </div>

                <div className='md:text-right'>
                    {/* Here text right is also vey important okey  */}
                   
                        <h3 className='text-zinc-800 md:text-3xl text-xl font-bold  '>{item.title}</h3>
                        <p className='text-zinc-600'>{item.para}</p>
                    
                </div>
            </div>
        )
    })




    // right values 
     const rightValues = value.slice(2,4).map(item=>{
        /* Use of slice is very important here becaue hame left me  2  hi chaiye tha but abhi vaha 4 aa raha hai to uske liya hame yeha slice use kerna pada okey  */
        return(

            <div  key={item.id} className='flex flex-row-reverse gap-7'>
                {/* Flex-row-reverse is imp see it my own okey */}
                <div>
                    <span className=' flex justify-center items-center  bg-gradient-to-b from-orange-400 to-orange-500 md:w-15 w-10  md:h-15 h-10 rounded-full md:text-3xl text-xl text-white'>
                        {/* Here flex justif centre and items centre is very important to note that okey keep this thing in mind okey  */}
                        {item.icon}
                    </span>
                </div>

                <div className='md:text-right'>
                    {/* Here text right is also vey important okey  */}
                   
                        <h3 className='text-zinc-800 md:text-3xl text-xl font-bold  '>{item.title}</h3>
                        <p className='text-zinc-600'>{item.para}</p>
                    
                </div>
            </div>
        )
    })





  return (
    <section >
        <div className='md:max-w-[1400px] px-10  mx-auto  '>

             <Heading   highlight="Our"  heading="Values"  />

             <div className='  gap-10  md:flex  '>

                {/* Left Value */}
                <div className=' flex flex-col md:gap-70  gap-1   md:text-[15px]  text-xs  ' >
                    {leftValues}
                </div>
                {/* Centre or Mid Image  */}

                <div  className='md:w-1/2    md:block  hidden'>
                {/* Here "md:block" is important  */}
                    <img src={basketveg}   />    {/* MY Mistake Is ki mena yeha img src="....." kerke likh diya the taht is my mistake okey */}
                </div>


                {/* Right Value */}

                <div  className='  md:text-[15px]  text-xs  flex flex-col md:gap-70  gap-1' >
                    {rightValues}

                </div>

             </div>


        </div>
    </section>
  )
}

export default Values

// yeha ham ek value ke name se array of object banata hai okey 
const value=[
    {
        id:1,
        title:'Trust',
        para: 'It is a long established fact that a reader will be distracted by the readable.',
        icon: <FaHeart />

    },

     {
        id:2,
        title:'Always Fresh',
        para: 'It is a long established fact that a reader will be distracted by the readable.',
        icon: <FaLeaf />

    },


     {
        id:3,
        title:'Food Safety',
        para: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
        icon: <FaShieldAlt />

    },

    {
        id:4,
        title:'100% Organic',
        para: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
        icon: <FaShieldAlt />

    }



]
