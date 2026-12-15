import React, { useContext, useState } from 'react'
import { FaRegEye } from "react-icons/fa6";
import { FaRegEyeSlash } from "react-icons/fa6";
import { GoPasskeyFill } from "react-icons/go";
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Register = () => {
  const {register,isLoading}=useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const [fullName,setFullName]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [focus,setFocus]=useState("");

  const handleRegister=async(e)=>{
    e.preventDefault();
    try{
      await register({fullName,email,password,focus});
    }catch(error){
      console.log(error.message);
    }
  }

  return (
    <div className='flex items-center justify-center w-full h-full bg-[#E5E7EB] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
      <div className="flex flex-col w-[440px] border-[2px] bg-[#FFFFFF] border-[#E5E7EB] rounded-[8px] py-4 px-8 gap-6">
        <div className="flex flex-col items-center gap-2">
          <h2 className='text-[28px] font-bold text-[#111827]'>Create your account</h2>
          <p className='text-[14px] text-[#4B5563]'>Start organizing classes, work<br/>
            projects, and personal goals.</p>
        </div>
        <form onSubmit={handleRegister} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="name" className='text-[14px] text-[#111827] font-medium'>Full name</label>
            <input type="text" value={fullName} onChange={(e)=>setFullName(e.target.value)} className='bg-[#F9FAFB] outline-none border-[2px] border-[#E5E7EB] px-[12px] py-[8px] rounded-[8px]' name="name" id="name" placeholder='Enter your full name' />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="email" className='text-[14px] text-[#111827] font-medium'>Email address</label>
            <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} className='bg-[#F9FAFB] outline-none border-[2px] border-[#E5E7EB] px-[12px] py-[8px] rounded-[8px]' name="email" id="email" placeholder='Enter your email' />
          </div>
          <div className="flex flex-col gap-1 w-full">
            <label htmlFor="password" className='text-[14px] text-[#111827] font-medium'>Password</label>
            <div className="relative w-full">
              <input type={showPassword ? "text" : "password"} value={password} onChange={(e)=>setPassword(e.target.value)} className='bg-[#F9FAFB] w-full outline-none border-[2px] border-[#E5E7EB] px-[12px] py-[8px] rounded-[8px]' name="password" id="password" placeholder='Enter your password' />
              {showPassword ? (
                <FaRegEyeSlash className='absolute right-[12px] top-[50%] translate-y-[-50%] cursor-pointer' onClick={() => setShowPassword(!showPassword)} />
              ) : (
                <FaRegEye className='absolute right-[12px] top-[50%] translate-y-[-50%] cursor-pointer' onClick={() => setShowPassword(!showPassword)} />
              )}
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="focus" className='text-[14px] text-[#111827] font-medium'>Primary focus</label>
            <select value={focus} onChange={(e)=>setFocus(e.target.value)} className='bg-[#F9FAFB] outline-none border-[2px] border-[#E5E7EB] px-[12px] py-[8px] rounded-[8px]' name="focus" id="focus">
              <option value="">Select your primary focus</option>
              <option value="work">Work</option>
              <option value="personal">Personal</option>
              <option value="student">Student</option>
              <option value="courses">Courses</option>
            </select>
          </div>
          <button disabled={isLoading} className='cursor-pointer bg-[#4F46E5] text-[#FFFFFF] py-[12px] px-[16px] rounded-[8px] hover:bg-[#2563EB]'>{isLoading ? (
            <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
          ) : "Create Account"}</button>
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
          Already have an account? <Link to="/login" className='text-[#4F46E5] font-semibold text-[14px] hover:underline'>Sign in</Link>
        </p>
      </div>
    </div>
  )
}

export default Register