import React, { useContext, useState } from "react";
import { IoSearchSharp } from "react-icons/io5";
import { FaRegMoon, FaRegSun } from "react-icons/fa";
import Avatar from "../assets/images.jpg";
import { AuthContext } from "../context/AuthContext";
import { Link, useNavigate } from "react-router";
import { TaskContext } from "../context/TaskContext";

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate=useNavigate();
  const { user, logout ,toggleDarkMode,isDark} = useContext(AuthContext);
  const {setSearchVal,searchVal}=useContext(TaskContext);

  const searchHandler=()=>{
    navigate("/all-tasks");
  }

  return (
    <div className="w-full bg-[#FFFFFF] h-[60px] flex items-center justify-between gap-2 px-[32px] py-[12px]">
      <div className="flex h-[38px] w-[448px] items-center bg-[#E5E7EB] rounded-lg">
        <div className="flex items-center gap-1 px-[10px] py-[4px] w-full">
          <IoSearchSharp className="text-[#6B7280] w-[18px] h-[18px]" />
          <input value={searchVal} onKeyUp={searchHandler} onChange={(e)=>setSearchVal(e.target.value)} type="text" placeholder="Search" className="bg-[#E5E7EB] outline-none h-full rounded-lg px-[8px] py-[4px] w-full" />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div
          className="flex items-center justify-center rounded-full bg-white border-[2px] border-[#D1D5DB] w-[38px] h-[38px] cursor-pointer"
          onClick={toggleDarkMode}
        >
          {isDark ? <FaRegSun className="text-[#4B5563] w-[20px] h-[20px]" /> : <FaRegMoon className="text-[#4B5563] w-[20px] h-[20px]" />}
        </div>

        <div className="relative">
          <div
            className="rounded-full cursor-pointer border-[2px] border-[#D1D5DB] w-[38px] h-[38px] overflow-hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <img src={Avatar} alt="Avatar" className="w-full h-full object-cover" />
          </div>

          {menuOpen && (
            <div className="absolute right-0 mt-2 w-[180px] bg-white rounded-lg shadow p-3 flex flex-col gap-2 z-10">
              <Link to={`/profile/${user._id}`} className="text-sm font-medium">{JSON.parse(user)?.fullName || "User"}</Link>
              <button onClick={logout} className="text-left text-sm text-red-500 hover:underline">
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NavBar;