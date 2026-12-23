import React, { useContext, useEffect, useState } from 'react'
import { IoIosCheckmarkCircleOutline } from "react-icons/io";
import { IoClose } from "react-icons/io5";
import { HiOutlineMenu } from "react-icons/hi";
import { PiCalendarDots } from "react-icons/pi";
import { LuWalletCards } from "react-icons/lu";
import { Link, useLocation } from 'react-router';
import { TaskContext } from '../context/TaskContext';

const SideBar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { pathname } = useLocation();
    const { tasks } = useContext(TaskContext);

    const todayTasks = tasks.filter((task) => new Date(task.time).toDateString() === new Date().toDateString());
    const completedTasks = tasks.filter((task) => task.completed);
    const workCategory = tasks.filter((task) => task.category === "work");
    const personalCategory = tasks.filter((task) => task.category === "personal");
    const studyCategory = tasks.filter((task) => task.category === "study");

    const Links = [
        { name: "Today", icon: <PiCalendarDots />, path: "/", count: todayTasks.length },
        { name: "All Tasks", icon: <LuWalletCards />, path: "/all-tasks", count: tasks.length },
        { name: "Completed", icon: <IoIosCheckmarkCircleOutline />, path: "/completed", count: completedTasks.length },
    ]
    const Info = [
        { color: "#4F46E5", title: "Work", count: workCategory.length },
        { color: "#DB2777", title: "Personal", count: personalCategory.length },
        { color: "#0284C7", title: "Study", count: studyCategory.length }
    ]

    // close the drawer with the Escape key
    useEffect(() => {
        const handleKey = (e) => e.key === "Escape" && setIsOpen(false);
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, []);

    return (
        <>
            {/* bar button: small screens only */}
            <button
                type="button"
                onClick={() => setIsOpen(true)}
                aria-label="Open menu"
                aria-expanded={isOpen}
                className='lg:hidden fixed top-3 left-3 z-30 flex items-center justify-center w-[40px] h-[40px] rounded-lg bg-[#FFFFFF] border border-[#E5E7EB] shadow-sm'
            >
                <HiOutlineMenu className='text-[22px] text-[#111827]' />
            </button>

            {/* dark overlay: click to close */}
            {isOpen && (
                <div onClick={() => setIsOpen(false)} className='lg:hidden fixed inset-0 z-40 bg-black/40' />
            )}

            <aside
                className={`fixed top-0 left-0 z-50 w-[255px] max-w-[85vw] h-dvh shrink-0 overflow-y-auto bg-[#FFFFFF] border-r-[2px] border-[#E5E7EB] flex flex-col gap-6 p-[24px] transition-all duration-300 lg:sticky lg:translate-x-0 lg:visible ${isOpen ? "translate-x-0 visible" : "-translate-x-full invisible"}`}
            >
                <div className="flex items-center justify-between w-full">
                    <div className="flex items-center gap-2">
                        <div className="flex items-center justify-center bg-[#4F46E5] w-[36px] h-[36px] rounded-lg">
                            <IoIosCheckmarkCircleOutline className='text-[#FFFFFF] text-[18px] font-bold' />
                        </div>
                        <p className='text-[20px] font-semibold text-[#111827]'>Flowlist</p>
                    </div>
                    <button type="button" onClick={() => setIsOpen(false)} aria-label="Close menu" className='lg:hidden'>
                        <IoClose className='text-[22px] text-[#4B5563]' />
                    </button>
                </div>

                <div className="flex flex-col gap-2 w-full">
                    <p className='text-[14px] font-semibold text-[#6B7280]'>Views</p>
                    <div className="flex flex-col gap-1 w-full">
                        {Links.map((link) => {
                            const active = pathname === link.path;
                            const textColor = active ? "text-[#312E81]" : "text-[#4B5563]";
                            return (
                                <Link to={link.path} onClick={() => setIsOpen(false)} key={link.path} className={`${active ? "bg-[#EEF2FF]" : "hover:bg-[#F3F4F6]"} flex items-center justify-between gap-3 rounded-[8px] px-[6px] py-[6px]`}>
                                    <div className="flex items-center gap-3">
                                        <span className={`${textColor} w-[20px] h-[20px]`}>{link.icon}</span>
                                        <p className={`${textColor} text-[14px] font-semibold`}>{link.name}</p>
                                    </div>
                                    <span className={`${textColor} text-[12px] font-medium`}>{link.count}</span>
                                </Link>
                            );
                        })}
                    </div>
                </div>

                <div className="flex flex-col gap-2 w-full">
                    <p className='text-[14px] font-semibold text-[#6B7280]'>PROJECTS</p>
                    <div className="flex flex-col gap-1 w-full">
                        {Info.map((info) => (
                            <div key={info.title} className="flex items-center justify-between gap-3 rounded-[8px] px-[6px] py-[6px]">
                                <div className="flex items-center gap-3">
                                    <span className='w-[10px] h-[10px] rounded-full' style={{ backgroundColor: info.color }}></span>
                                    <p className='text-[14px] text-[#4B5563]'>{info.title}</p>
                                </div>
                                <span className='text-[12px] font-medium text-[#4B5563]'>{info.count}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </aside>
        </>
    )
}

export default SideBar
