import React from 'react'

const RightPanel = () => {

    const inputStyle = `w-full rounded-lg py-4 px-2 border border-[#111111] font-medium`;

    return (
        <div className='flex flex-col justify-center items-center flex-1'>
            <img className="h-20" src="/assets/insta-logo.png" alt="" />
            <h1 className='text-lg font-medium mt-5'>Get the full experience with the tablet app</h1>

            <form className='w-full p-10 flex flex-col items-center gap-y-2'>
                <p className='self-start text-gray-600 font-bold text-lg'>Log into Instagram</p>
                <input type="text" className={`${inputStyle}`} placeholder='Mobile number,username or email' />
                <input type="text" className={`${inputStyle} mt-3`} placeholder='Password' />
                <button className='text-cyan-700 font-medium'><a href="">Signup</a></button>
                <button className='text-cyan-700 font-medium'><a href="">Forgot Password?</a></button>
            </form>
                      

        </div>
    )
}

export default RightPanel