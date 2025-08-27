import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import logo from "../images/logo.png";
import image from "../images/authPageSide.png";

const Login =() => {
    const [email, setEmail]= useState("");
    const [pwd, setPwd]= useState("");

    const submitForm = (e) => {
        e.preventDefault();
    }
    return (
        <div className="container w-screen min-h-screen flex items-center justify-between md:pl-[100px] flex-col md:flex-row">
            <div className="w-[35%]">
                <img className='w-[200px]' src={logo} alt="" />
                <form onSubmit={submitForm} className='w-full md:mt-[60px]' action="">
                    <div className="inputBox">
                        <input required onChange={(e)=>{setEmail(e.target.value)}} value={email} type="email" placeholder='Email' />
                    </div>
                    <div className="inputBox">
                        <input required onChange={(e)=>{setPwd(e.target.value)}} value={pwd} type="password" placeholder='Password' />
                    </div>
                    <p className='text-[grey]'>Don't have an account <Link to="/signUp" className='text-[#00AEEF]'>SignUp</Link></p>
                    <button className="btnBlue w-full mt-[20px]">Log In</button>
                </form>
            </div>
            <div className="right md:w-[55%]">
                <img className='md:h-[100vh] md:w-[100%] md:object-cover block' src={image} alt="" />
            </div>
        </div>
    )
}

export default Login