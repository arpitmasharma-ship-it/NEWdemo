import React from 'react'
import Navbar from '../Navbar/Navbar'
import Hero from '../Hero/Hero'
import Category from '../Category/Category'
import Values from '../Values/Values'
import Products from '../Products/Products'
import Discount from '../Discount/Discount'
// my mistake mena yeha process ko import nai kiya yaar okey keep this thing in mind okey 
import Process from '../Process/Process'
import Testimonials from '../Testimonials/Testimonials'
import Footer from '../Footer/Footer'

function Home() {
  return (
    <div>
      <Navbar /> {/* because when we are using react router dom and making layout now we dont need navbar here */}

      <Hero />
      < Category />
      <Values />
      <Products/>
      <Discount/>
      <Process/>
      <Testimonials/>
      <Footer/>
      




    </div>
  )
}

export default Home
