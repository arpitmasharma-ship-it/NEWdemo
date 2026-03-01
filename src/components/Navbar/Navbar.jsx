import React, { useEffect, useState } from 'react'
import { GoHeartFill } from "react-icons/go";
import { FaShoppingBag } from "react-icons/fa";
import { FaSearchengin } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import { TbMenu3 } from "react-icons/tb";

function Navbar() {


    // my mstake is ki mena "useState" And "ToggleMenu" return ke ander likh diya tha yaar 
    // hama  yeha ek state banana padega jisse ki ham hamburger ko enable ker saka okey 
    const [showMenu, setShowMenu] = useState(false);

    // yeha ham ek satate variable banayenga jisse ham ye kerna me help hofi ki jab ham scrol kera to show show ho thikhey okey 
    const [isScrolled, setIsScrolled] = useState(false);


    // and hamburger ko enable kerna ke liya ek toggle function bhi create kerna padega
    const toggleMenu = () => {
        setShowMenu(!showMenu)
    }

    // use effect for navbar shadow  okey 
    useEffect(()=>{
        const handleScroll=()=>{
            setIsScrolled(window.scrollY>10)
            /* jab window.scrollY ka value greater hoga 10 se means hai ki  ham ne scroll ker liya hai okey  */

        }

        
            window.addEventListener('scroll' , handleScroll)  // my mistake is ki mena isse handleScroll  function ke ander hi rakh diya tha yaar 
    },[])


    return (




        <header className={` bg-white fixed top-0 right-0 left-0  z-50   ${isScrolled ? 'shadow-lg' :''}`}>
            {/* yeha z-50 dalana se jo slider navbar ke uper se ja raha tha vo issue solve ho gaya hai okey  */}
            <nav className='          h-[10vh] flex justify-between md:flex justify-between  max-w-[1400px] mx-auto h-[14vh]  items-center px-10'>
                {/* LOGO SECTION */}
                <a href="#" className='text-3xl font-bold' >
                    Gr<span className='text-orange-500 uppercase '>O</span>cify
                </a>
                {/* Desktop menu  */}

                <ul className=' md:flex items-center gap-x-15 hidden '>
                    {/* here it ia a media query Where  md:     Means ki hama middem size ke upper ye sab rekhana hai okey */}
                    <li><a href="#" className='font-semibold tracking-wider text-orange-800  ' >Home</a></li>
                    <li><a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-800 ' >About Us</a></li>
                    <li><a href="#" className='font-semibold tracking-wider text-zinc-800  hover:text-orange-800' >Process</a></li>
                    <li><a href="#" className='font-semibold tracking-wider text-zinc-800  hover:text-orange-800'>Contact Us</a></li>


                </ul>

                {/* Nav Action */}


                <div className='flex items-center gap-x-5'>

                    {/* Input field  */}

                    {/* focus:outline-0   it is very good to remove that default bordeer from search input okey ***** */}
                    <div className=' md:flex p-1 border-2 border-orange-500 rounded-full hidden '>
                        <input type="text" placeholder='Search...' name='text' id='text' autoComplete='off' className='flex-1  h-[5vh] px-3 focus:outline-0 ' />
                        <button className='text-2xl px-2 bg-gradient-to-b from-red-600 to-orange-500 cursor-pointer  rounded-full'>
                            <FaSearchengin />
                        </button>
                    </div>


                    <a href="#" className='text-2xl text-zinc-800  hover:text-gray-100 rounded-full'><GoHeartFill /></a>
                    <a href="#" className='text-2xl text-zinc-800   hover:text-gray-100 '   ><FaShoppingBag /></a>

                    {/* To Manage Media Query  */}
                    {/* onclick toggle kerna se toggle ka call chala jayega and hamburger work kerna lagega okey */}
                    <a href="#" className=' text-2xl text-zinc-800 md:hidden' onClick={toggleMenu}  >
                        {/* Hamburger */}


                        {showMenu ? <TbMenu3 /> : <GiHamburgerMenu />} {/* yeha per bhi ternary operator hai ek show menu true hai to ye and ani to ye  */}


                    </a>
                </div>


                {/* Mobile Menu  */}

                {/* left se 50% ka matlab hai left-1/2  */}
                {/* alpha value kam kerna  becaue ki jab hame blur kerna hai tab use leta hai ham isse okey ke liya /....   for example   bg-orange-500/50 */}


                <ul className={`md:hidden flex flex-col items-center gap-x-15  absolute   gap-y-15 bg-orange-500/15   backdrop-blur-xl p-10 top-30 -left-full  transform -translate-x-1/2 rounded-2xl transition-all duration-500 shadow-2xl ${showMenu ? 'left-1/2' : ""} `}>
                    {/*   MOST IMPORTANT IS KI HAMNE ISCLASS ME SCRIPT LIKH HAI OK PURA CLASSNAME {IN BRACKET KE ANDER HAI }
    yeha  this is very important and ``  ye wala desh and {} ye wala bracket and  ${showMenu?'left-1/2':"" } is important  */}


                    {/* here it ia a media query Where  md:     Means ki hama middem size ke upper ye sab rekhana hai okey */}
                    <li><a href="#" className='font-semibold tracking-wider text-orange-800  ' >Home</a></li>
                    <li><a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-800 ' >About Us</a></li>
                    <li><a href="#" className='font-semibold tracking-wider text-zinc-800  hover:text-orange-800' >Process</a></li>
                    <li><a href="#" className='font-semibold tracking-wider text-zinc-800  hover:text-orange-800'>Contact Us</a></li>


                    <li className=' md:hidden   flex p-1 border-2 border-orange-500 rounded-full  '>
                        <input type="text" placeholder='Search...' name='text' id='text' autoComplete='off' className='flex-1  h-[5vh] px-3 focus:outline-0 ' />
                        <button className='text-2xl px-2 bg-gradient-to-b from-red-600 to-orange-500 cursor-pointer  rounded-full'>
                            <FaSearchengin />
                        </button>
                    </li >


                </ul>












            </nav>
        </header>
    )
}

export default Navbar
