import React from 'react'
import logo from '../images/logo.png'
import {Link} from 'react-router-dom'
import Avatar from 'react-avatar';
import { MdLightMode } from "react-icons/md";
import { IoGridOutline } from "react-icons/io5";
import { toggleclass } from '../helper';
const NavBar =() => {
    return (
        <>
        <div className="navbar flex items-center justify-around px-[100px] h-[80px] bg-[#141414] md:gap-[620px]">
            <div className="logo">
                <img className='w-[140px] cursor-pointer' src={logo} alt="" />
            </div>
            <div className="links flex items-center gap-[13px]">
                <Link>Home</Link>
                <Link>About</Link>
                <Link>Contact</Link>
                <Link>services</Link>
                <Avatar onClick={()=>{toggleclass(".dropdown","hidden")}} name="Wim Mostmans" size="30" className='rounded-full cursor-pointer'/>
            </div>
            <div className='dropdown hidden rounded-lg bg-[#1A1919] p-[10px] absolute right-[110px] top-[70px] w-[150px] h-[175px]'>
               <div className='py-[10px] border-b-[1px] border-bg-white'>
                 <h3 className='text-[19px] leading-6'>Arijit Chatterjee</h3>
               </div>
               <i className='flex items-center gap-2 mt-3 cursor-pointer'><MdLightMode /> Light Mode</i>
               <i className='flex items-center gap-2 mt-3 cursor-pointer'><IoGridOutline/> Grid Layout</i>
            </div>
        </div>
        </>
    )
}

export default NavBar