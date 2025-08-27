import React from 'react'
import Img from '../images/code.png'
import Imgs from '../images/delete.png'
const Gridcard = () => {
  return (
    <>
    <div className="gridcard bg-[#141414] w-[270px] h-[180px] cursor-pointer rounded-lg hover:bg-[#242424] p-[10px]">
      <img className='w-[80px]' src={Img} alt="" />
      <h3 className='text-[20px] line-clamp-1'>My First project..</h3>
       <div className='flex items-center justify-between'>
      <p className='text-gray-500 text-sm'>Created on 28 july 2025</p>
      <img className='w-[25px]' src={Imgs} alt="" />
    </div>
    </div>
   
    </>
  )
}

export default Gridcard