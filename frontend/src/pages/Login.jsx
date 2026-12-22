import React, { useContext, useState } from 'react'
import { FaRegEye } from "react-icons/fa6";
import { FaRegEyeSlash } from "react-icons/fa6";
import { GoPasskeyFill } from "react-icons/go";
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const {login,isLoading}=useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [rememberMe,setRememberMe] = useState(false);

  const handleLogin = async(e) => {
    e.preventDefault();
    await login({email,password,rememberMe});
    setEmail("");
    setPassword("");
    setRememberMe(false);
  }
  
  return (
    <div className='flex items-center justify-center w-full h-full bg-[#E5E7EB] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
      <div className="flex flex-col w-[440px] border-[2px] bg-[#FFFFFF] border-[#E5E7EB] rounded-[8px] py-4 px-8 gap-6">
        <div className="flex flex-col items-center gap-2">
          <h2 className='text-[28px] font-bold text-[#111827]'>Welcome back</h2>
          <p className='text-[14px] text-[#4B5563]'>Sign in to organize your tasks and daily schedule.</p>
        </div>
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="email" className='text-[14px] text-[#111827] font-medium'>Email address</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className='bg-[#F9FAFB] outline-none border-[2px] border-[#E5E7EB] px-[12px] py-[8px] rounded-[8px]' name="email" id="email" placeholder='Enter your email' />
          </div>
          <div className="flex flex-col gap-1 w-full">
            <div className="flex items-center justify-between">
              <label htmlFor="password" className='text-[14px] text-[#111827] font-medium'>Password</label>
              <Link to="/forget-password" className='text-[12px] text-[#4F46E5] font-medium hover:underline'>Forgot password?</Link>
            </div>
            <div className="relative w-full">
              <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} className='bg-[#F9FAFB] w-full outline-none border-[2px] border-[#E5E7EB] px-[12px] py-[8px] rounded-[8px]' name="password" id="password" placeholder='Enter your password' />
              {showPassword ? (
                <FaRegEyeSlash className='absolute right-[12px] top-[50%] translate-y-[-50%] cursor-pointer' onClick={() => setShowPassword(!showPassword)} />
              ) : (
                <FaRegEye className='absolute right-[12px] top-[50%] translate-y-[-50%] cursor-pointer' onClick={() => setShowPassword(!showPassword)} />
              )}
            </div>
          </div>
          <div className="flex items-center gap-2 w-full">
            <input type="checkbox" value={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} className='w-[16px] h-[16px] rounded-[6px]' name="remember" id="remember" />
            <label htmlFor="remember" className='text-[14px] text-[#4B5563]'>Keep me signed in for 30 days</label>
          </div>
          <button disabled={isLoading} type="submit" className='cursor-pointer bg-[#4F46E5] text-[#FFFFFF] py-[12px] px-[16px] rounded-[8px] hover:bg-[#2563EB]'>{isLoading ? (
            <span className="inline-block w-5 h-5 boder-2 border-white border-t-transparent rounded-full animate-spin"></span>
          ):"Sign In"}</button>
        </form>
        <div className="relative flex items-center justify-center gap-2">
          <span className='bg-[#6B7280] h-[2px] w-full'></span>
          <p className='absolute text-[#6B7280] left-1/2 flex items-center justify-center transform -translate-x-1/2 text-[14px] font-medium w-[36px] h-[16px] bg-[#ffffff]'>or</p>
        </div>
        <button className='bg-[#FFFFFF] cursor-pointer flex items-center justify-center gap-2 border-[2px] border-[#E5E7EB] text-[#111827] py-[8px] px-[16px] rounded-[8px] hover:bg-[#F9FAFB]'>
          <GoPasskeyFill />
          <p>Continue with Google</p>
        </button>
        <p className='text-[14px] text-[#4B5563] text-center'>
          Don't have an account? <Link to="/register" className='text-[#4F46E5] font-semibold text-[14px] hover:underline'>Create one</Link>
        </p>
      </div>
    </div>
  )
}

export default Login