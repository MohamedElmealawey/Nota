import React, { useContext, useState } from 'react'
import { IoIosCheckmarkCircleOutline } from "react-icons/io";
import { MdOutlineCalendarMonth } from "react-icons/md";
import { PiCalendarDots } from "react-icons/pi";
import { LuWalletCards } from "react-icons/lu";
import { Link } from 'react-router';
import { TaskContext } from '../context/TaskContext';

const SideBar = () => {
    const [activeLink, setActiveLink] =useState("Today");
    const {tasks}=useContext(TaskContext);
    const todayTasks=tasks.filter((task)=>new Date(task.time).toDateString() === new Date().toDateString());
    const completedTasks=tasks.filter((task)=>task.completed);
    const workCategory=tasks.filter((task)=>task.category==="work");
    const personalCategory=tasks.filter((task)=>task.category==="personal");
    const studyCategory=tasks.filter((task)=>task.category==="study");

    const Links=[
        {name:"Today",icon:<PiCalendarDots/>,path:"/",count:todayTasks.length},
        {name:"All Tasks",icon:<LuWalletCards/>,path:"/all-tasks",count:tasks.length},
        {name:"Completed",icon:<IoIosCheckmarkCircleOutline/>,path:"/completed",count:completedTasks.length},
    ]
    const Info=[
        {color:"#4F46E5",title:"Work",count:workCategory.length},
        {color:"#DB2777",title:"Personal",count:personalCategory.length},
        {color:"#0284C7",title:"Study",count:studyCategory.length}
    ]
  return (
    <div className='w-[255px] h-[100vh] bg-[#FFFFFF] border-r-[2px] border-[#E5E7EB] flex flex-col justify-start gap-6 p-[24px]'>
        <div className="flex items-center gap-2 w-full">
            <div className="flex items-center justify-center bg-[#4F46E5] w-[36px] h-[36px] rounded-lg" >
                <IoIosCheckmarkCircleOutline className='text-[#FFFFFF] text-[18px] font-bold'/>
            </div>
            <p className='text-[20px] font-semibold text-[#111827]'>Flowlist</p>
        </div>
        <div className="flex flex-col gap-2 w-full">
            <p className='text-[14px] font-semibold text-[#6B7280]'>Views</p>
            <div className="flex flex-col gap-1 w-full">
                {Links.map((link,index)=>(
                    <Link to={link.path} onClick={() => setActiveLink(link.name)} key={index} className={`${activeLink === link.name ? "bg-[#EEF2FF]" : "hover:bg-[#F3F4F6]"} flex items-center justify-between gap-3 rounded-[8px] px-[6px] py-[6px]`}>
                        <div className="flex items-center gap-3">
                            <span className={`${activeLink === link.name ? "text-[#312E81]" : "text-[#4B5563]"} w-[20px] h-[20px]`}>{link.icon}</span>
                            <p className={`${activeLink === link.name ? "text-[#312E81]" : "text-[#4B5563]"} text-[14px] font-semibold`}>
                                {link.name}
                            </p>
                        </div>
                        <span className={`${link.status === "active" ? "text-[#312E81]" : "text-[#4B5563]"} text-[12px] font-medium`}>
                            {link.count}
                        </span>
                    </Link>
                ))}
            </div>
        </div>
        <div className="flex flex-col gap-2 w-full">
            <p className='text-[14px] font-semibold text-[#6B7280]'>PROJECTS</p>
            <div className="flex flex-col gap-1 w-full">
                {Info.map((info,index)=>(
                    <div key={index} className="flex items-center justify-between gap-3 rounded-[8px] px-[6px] py-[6px]">
                        <div className="flex items-center gap-3">
                            <span className='w-[10px] h-[10px] rounded-full' style={{ backgroundColor: info.color }}></span>
                            <p className='text-[14px] text-[#4B5563]'>{info.title}</p>
                        </div>
                        <span className='text-[12px] font-medium text-[#4B5563]'>
                            {info.count}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    </div>
  )
}

export default SideBar