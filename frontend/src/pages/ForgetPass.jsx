import React, { useContext, useState } from 'react'
import { MdLockReset } from "react-icons/md";
import { Link } from 'react-router';
import { AuthContext } from '../context/AuthContext';

const ForgetPass = () => {
  const [email,setEmail]=useState("");
  const {forgetPassword,isLoading}=useContext(AuthContext);

  const handleForgetPass=async(e)=>{
    e.preventDefault();
    await forgetPassword({email});
  }
  return (
    <div className='flex items-center justify-center w-full h-full'>
      <div className='flex flex-col w-[420px] bg-[#FFFFFF] rounded-lg p-[32px] gap-2'>
        <div className="flex flex-col items-center justify-center gap-1">
          <span className='w-[48px] h-[48px] flex items-center justify-center rounded-full bg-[#EEF2FF] text-[#312E81]'><MdLockReset className='w-[24px] h-[24px]'/></span>
          <h2 className='text-[24px] font-bold text-[#111827]'>Forgot password?</h2>
          <p className='text-center text-[14px] text-[#4B5563]'>Enter the email linked to your<br/>
            account and we'll send a reset link.</p>
        </div>
        <form className='flex flex-col gap-2.5'>
          <label htmlFor="email" className='text-[12px] font-medium text-[#111827]'>Email address</label>
          <input
            type="email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            id="email"
            placeholder='maya.lin@university.edu'
            className="px-[12px] py-[8px] bg-[#F9FAFB] rounded-lg border-[1px] outline-none border-[#E5E7EB] placeholder:text-[#6B7280] placeholder:text-[13px]"
          />
          <button onClick={handleForgetPass} disabled={isLoading} className='text-[14px] cursor-pointer px-[16px] py-[9px] bg-[#4F46E5] rounded-lg  font-semibold text-[#FFFFFF]'>
            {isLoading ? "loading..." : "Send Reset Link"}
          </button>
        </form>
        <div className="flex items-center justify-center mt-[15px] gap-1">
          <p className='text-[12px] text-[#4B5563]'>Remembered your password?</p> 
          <Link to={"/login"} className='text-[#4F46E5] font-semibold text-[12px]'>Back to Sign In</Link>
        </div>
      </div>
    </div>
  )
}

export default ForgetPass