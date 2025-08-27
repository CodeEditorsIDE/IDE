import React from 'react'
import logo from '../images/logo.png'
import { FiDownload } from "react-icons/fi";

const EditorNavBar = () => {
    return (
        <>
            <div className="EditorNavBar flex items-center justify-between px-6 md:px-16 lg:px-24 h-[80px] bg-[#141414]">
                <div className="logo">
                    <img className='w-[150px] cursor-pointer' src={logo} alt="logo" />
                </div>
                <p className="whitespace-nowrap">File / <span className='text-[grey]'>My First Project</span></p>
                <i className='p-[5px] btn bg-black rounded-[5px] cursor-pointer text-[20px]'>
                    <FiDownload />
                </i>
            </div>
        </>
    )
}

export default EditorNavBar;
