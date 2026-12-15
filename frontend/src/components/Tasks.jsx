import React, { useContext } from 'react'
import { LuClock4 } from "react-icons/lu";
import { GoPencil } from "react-icons/go";
import { BsTrash } from "react-icons/bs";
import { TaskContext } from '../context/TaskContext';
import { IoIosWarning } from "react-icons/io";

const Tasks = ({tasks}) => {
    const {updateTaskStatus,deleteTask,updateTask}=useContext(TaskContext);
    
    if (tasks.length==0) {
        return (
            <div className="flex flex-col items-center justify-center py-12 text-center">
                <p className="flex gap-1 items-center text-lg font-medium text-gray-500">
                    <IoIosWarning/>  
                    <span>No tasks to show!</span>
                </p>
                <p className="mt-1 text-sm text-gray-400">
                    Create a new task to get started.
                </p>
            </div>
        );
    }
  return (
    <div className='w-full h-full flex flex-col gap-2'>
        <div className="flex items-center justify-between">
            <h2 className='text-[16px] font-semibold text-[#111827]'>Tasks</h2>
            <span className='text-[12px] font-medium text-[#4B5563]'>{tasks.length} remaining</span>
        </div>
        <div className="flex flex-col w-full gap-2">
            {tasks.map((task) => (
                <div key={task.title} className="flex items-center justify-between w-full bg-[#FFFFFF] px-[16px] py-[12px] rounded-lg">
                    <div className="flex items-center gap-3">
                        <input type="checkbox" checked={task.completed} onChange={() => updateTaskStatus(task._id)} className="form-checkbox h-[20px] w-[20px] text-[#4F46E5] rounded-xl focus:ring-[#4F46E5]" />
                        <div className="flex flex-col gap-0.5">
                            <h3 className={`${task.completed ? "text-[15px] font-medium text-[#4B5563] line-through" : "text-[15px] font-medium text-[#111827]"} `}>{task.title}</h3>
                            <div className="flex items-center gap-3">
                                <p className='text-[12px] font-medium text-[#4B5563] flex items-center gap-1'>
                                    <LuClock4 className='w-[15px] h-[15px] text-[#4B5563]' /> {new Date(task.time).toLocaleString()}
                                </p>
                                <p className='text-[12px] font-medium text-[#4B5563] flex items-center gap-1'>
                                    <span className={`w-[8px] h-[8px] rounded-full ${task.category === 'work' ? 'bg-[#4F46E5]' : task.category === 'personal' ? 'bg-[#DB2777]' : 'bg-[#0284C7]'}`}></span>
                                    {task.category}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-5">
                        <span className={`px-[8px] py-[4px] rounded-full text-[10px] font-medium ${task.priority === 'high' ? 'bg-[#FECACA] text-[#DC2626]' : task.priority === 'medium' ? 'bg-[#FEF3C7] text-[#D97706]' : 'bg-[#DBEAFE] text-[#1D4ED8]'}`}>
                            {task.priority}
                        </span>
                        <button className="cursor-pointer text-[#4B5563] hover:text-[#4F46E5] ]">
                            <GoPencil onClick={()=>updateTask(task._id)} className='w-[14px] h-[14px]' />
                        </button>
                        <button onClick={()=>deleteTask(task._id)} className="cursor-pointer text-[#4B5563] hover:text-[#DC2626]">
                            <BsTrash className='w-[14px] h-[14px]' />
                        </button>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Tasks