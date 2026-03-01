import React from 'react'
import Heading from '../Heading/Heading'
import Category from '../Category/Category'
import { useState } from 'react'
// my mistake is ki mena card ko import hi nai kiya okey 
import Cards from '../Cards/Cards'
import Button from '../Button/Button'

// here we are importinf ProductsList To access All Products in this file

import ProductList from "../ProductList/ProductList"

// my mistake is ki mena yeha link ko import nai kiya tha yaar 






function Products() {

    // now here we have to create an array categories okey 
    const categories = ['All', 'Fruits', 'Vegetables', 'Dairy', 'SeaFood']


    // all wala tab ko  initally active kerna le liya we need to do this okey 
    const [activeTab, setActiveTab] = useState('All');

// items ko filter kerna ke liye we need to do this okey 

    let filteredItems = activeTab === 'All'
    ? ProductList :ProductList.filter(item=>item.category === activeTab)

    // renderinf Cards 
    const renderCards = filteredItems.slice(0,8).map(item=>{
   // isse upper wali line me phele filterItems ki jagha ProductList tha jise hamne hata ker filteredItems ker diya to use filter


        /* Yeha hamne slice ka use kiya hai because products me sare products show ho raha the and hame shrif 8 products show kerana the islye we have used slice(0,8)  okey */
        return(
            <Cards image={item.image}  name={item.name}  price={item.price}/>
        )
    })

    return (
        <section>
            <div className='max-w-[1400px] mx-auto px-10 py-20'>

                <Heading highlight="Our" heading="Products" />

                {/* Yeha pe categories name ke array  ke ander jo hai use get kerna ke liya we need to do this okey */}

                {/* Tabs  */}
                <div className='flex  flex-wrap gap-10 items-center justify-center my-10 '  >
                    {categories.map(category => {
                        return (
                            <button key={category}

                                // iss classname me hame script likhani hai islye we need to use `` and ${}
                                className={`px-5 rounded-lg py-2 text-lg cursor-pointer  text-black 
                     ${activeTab === category ? ' bg-gradient-to-b from-orange-400 to-orange-500 text-white' : 'bg-zinc-100'}`}
                                onClick={() => {
                                    // matlab jiss bhi category pe click kerange uss pe chala jayega okey 
                                    setActiveTab(category)
                                }}>
                                {category}
                            </button>



                        )
                    })
                    }
                </div>

                {/* Products Listing okey okey  */}
               

               <div className='grid md:grid-cols-4  grid-cols-1  gap-9 mt-20' >
                {renderCards}
               </div>


               <div className='text-center mt-10'>

                {/* to add multi pages okey */}
                {/* <Button  content="View All"    /> */}

               <Button content="View All" />
                       </div>
             


            


            </div>
        </section>
    )
}

export default Products;





