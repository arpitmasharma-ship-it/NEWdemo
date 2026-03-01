import React from 'react'
import Heading from "../../components/Heading/Heading"
import { TbCircleNumber1Filled  ,  TbCircleNumber2Filled , TbCircleNumber3Filled , TbCircleNumber4Filled} from "react-icons/tb";
import { PiFactory, PiPlantDuotone } from "react-icons/pi";
import { SlBadge } from 'react-icons/sl';
import { BsTruck } from 'react-icons/bs';
function Process() {

// my mistake is ki me return ke ander ye create ker raha tha this is my mistake okey 
  // i have to create it outside okey 

  
     const renderSteps  = steps.map(item=>{
        return(
   
            <div className={`flex  flex-col gap-3 items-center   ${item.id %2 === 0 ? "md:-mt-120" :'' }  ` }>

                {/* STYLING OD NUMBER IS VEY AMAZING SEE HOW IT IS DONE OKEY */}
                 <span className= 'flex rounded-full justify-center items-center  md:w-18 w-7  md:h-18 h-7 md:text-8xl  text-6xl  bg-zinc-800 text-white outline-3px outline-offset-7 outline-zinc-800 outline-dashed'   >
                    {item.number}
                 </span>

                 <div className='flex  items-center gap-3 ' >
                    
                        <span className='flex bg-gradient-to-b from-orange-400 to-orange-500 text-white md:w-15 w-12  md:h-15 h-12 rounded-full  justify-center items-center md:text-3xl text-xs '>
                            {item.icon}
                        </span>
                    
                   <div className=''>
                    <h4 className='text-zinc-800  text-2xl font-bold ' >
                        {item.title}

                    </h4>
                    <p  className='text-zinc-600 mt-2'>
                        {item.para}
                    </p>
                   </div>
                 </div>
            </div>
        )
     })





    return (

  


        <section>
           <div className='max-w-[1400px] mx-auto px-10 py-20 '>
             <div className=' flex md:justify-self-start  justify-center  ' >
                <Heading highlight="Our" heading="Process" />
            </div>

            
            {/* Render Steps */}
            <div className='flex md:flex-row flex-col gap-5 mt-20  items-center justify-center md:pt-60 ' >
                {renderSteps}
            </div>
           </div>
        </section>
    )
}

export default Process

// this is an array of object okey 

const steps = [
    {
        id: 1,
        number: <TbCircleNumber1Filled />,
        title: "Sourcing",
        para: "It is a long established fact that a reader",
        icon: <PiPlantDuotone />,
    },

    {
        id: 2,
        number: <TbCircleNumber2Filled />,
        title: "Manufacturing",
        para: "It is a long established fact that a reader",
        icon: <PiFactory />,
    },

    {
        id: 3,
        number: <TbCircleNumber3Filled />,
        title: "Quality Control",
        para: "It is a long established fact that a reader",
        icon: <SlBadge />,
    },

    {
        id: 4,
        number: <TbCircleNumber4Filled />,
        title: "Logistics",
        para: "It is a long established fact that a reader",
        icon: <BsTruck />,
    }
]
