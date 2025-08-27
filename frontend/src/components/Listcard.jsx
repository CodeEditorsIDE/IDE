import React from 'react'
import Img from '../images/code.png'
import Imgs from '../images/delete.png'
const Listcard = () => {
  return (
    <>
    <div className="listcard mb-3 flex items-center justify-between w-[full] p-[10px] cursor-pointer rounded-lg bg-[#141414] hover:bg-[#202020]">
      <div className='flex items-center gap-2'>
        <img className='w-[50px]' src={Img} alt="" />
        <div>
        <h3 className='text-[20px]'>My First project..</h3>
        <p className='text-gray-500 text-sm'>Created on 28 july 2025</p>
      </div>
      </div>
      <div>
        <img className='w-[25px]' src={Imgs} alt="" />
      </div>
    </div>
    </>
  )
}

export default Listcard