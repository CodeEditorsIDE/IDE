import React from 'react'
import NavBar from '../components/NavBar'
import { useState } from 'react'
import Gridcard from '../components/Gridcard'
import Listcard from '../components/Listcard'
const Home =() => {
    const [isGridLayout, setisGridLayout] = useState(true)
    return (
        <>
        <NavBar/>
            <div className='flex items-center justify-between px-[100px] my-[40px]'>
                <h2 className='text-2xl'>Hii, coder👋</h2>
                <div className='flex items-center gap-1'>
                    <div className="inputbox w-[250px] rounded-lg">
                     <input type="text" placeholder='Search Here....!' />
                </div>
                <button className='btnBlue rounded-full !p-[7px] px-[10px] text-[10px] mb-4'>+</button>
                </div>
            </div>
          <div className="cards">
            {
                isGridLayout ?
                <div className='grid px-[100px]'>
                    <Gridcard />
                    <Gridcard />
                    <Gridcard />
                </div> :
                <div className='listcard px-[100px]'>
                    <Listcard />
                    <Listcard />
                    <Listcard />
                </div>
            }
          </div>
        </>
    )
}

export default Home