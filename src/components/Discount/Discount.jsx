import React from 'react'
import Button from "../Button/Button"
import freshfruits from "../../assets/fresh-fruits.png"


function Discount() {
  return (    <section className='bg-zinc-100 :bg-center  bg-contain bg-right bg-no-repeat     ' style={{backgroundImage:`url(${freshfruits})`}}    >  {/* My mistake is ki mere url ()  and bracket me gap tha gap nai hona chaiye okey  */}
      <div className=' md:bg-transparent  bg-zinc-100 flex  md:flex-row flex-col   py-10 max-w-[1400px] px-10   mx-auto'>

        <span  className='md:text-9xl text-5xl text-orange-500 font-bold transform md:-rotate-90 h-fit self-center '  >20%</span> {/* In -rotation-90  sign if minus - is important to make correct apperance okey */}

        <div className='max-w-[700px]' >
          <h3 className='md:text-7xl text-xl text-zinc-800 font-bold md:text-left    text-center '>First Order Discount!</h3>

 
          <p className='text-zinc-600 my-6 md:max-w-[600px] max-w-[500px]  md:text-left     text-center '>
            Enjoy an exclusive first order discount on our grocery website! Shop fresh essentials and save big on your first purchase. Fast delivery and quality guaranteed.
          </p>


          <div className=' md:text-left  text-center ' >
            
          <Button content="Get A Discount " />
          </div>



        </div>


      </div>
    </section>
  )
}

export default Discount
