import React, { useContext } from 'react'
import { LuClock4 } from "react-icons/lu";
import { BsTrash } from "react-icons/bs";
import { TaskContext } from '../context/TaskContext';

const Completed = () => {
  const {tasks,deleteTask}=useContext(TaskContext);
  const completedTasks=tasks.filter((task)=>task.completed);

  return (
    <div className='w-full h-full flex flex-col bg-[#E5E7EB] gap-4'>
      <div className="flex flex-col gap-3 w-full">
        <div className="flex flex-col w-full">
          <h2 className='text-[28px] font-bold text-[#111827]'>Completed</h2>
          <div className="flex items-center justify-between">
            <p className='text-[14px] text-[#4B5563]'>Archive of finished tasks—uncheck any item to restore it</p>
            <span className='bg-[#FFFFFF] cursor-pointer rounded-lg px-[12px] py-[4px] text-[12px] font-medium text-[#4B5563]'>Clear history</span>
          </div>
        </div>
        <div className="flex items-center justify-between mt-3 p-[18px] bg-[#FFFFFF] rounded-xl">
          <div className="flex flex-col gap-2">
            <p className='text-[12px] font-medium text-[#4B5563]'>Finished This Week</p>
            <span className='text-[28px] font-bold text-[#4F46E5]'>{completedTasks.length}</span>
          </div>
          <div className="flex flex-col gap-2">
            <p className='text-[12px] font-medium text-[#4B5563]'>Current Streak</p>
            <span className='text-[28px] font-bold text-[#111827]'>6 days</span>
          </div>
          <div className="flex flex-col gap-2">
            <p className='text-[12px] font-medium text-[#4B5563]'>Top Category</p>
            <span className='text-[28px] font-bold text-[#111827]'>Work & Study</span>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
            <h2 className='text-[16px] font-semibold text-[#111827]'>Completed History</h2>
            <span className='text-[12px] font-medium text-[#4B5563]'>{completedTasks.length} tasks</span>
        </div>
        <div className="flex flex-col w-full gap-2">
            {completedTasks.map((task) => (
                <div key={task.id} className="flex items-center justify-between w-full bg-[#FFFFFF] px-[16px] py-[12px] rounded-lg">
                    <div className="flex items-center gap-3">
                        <input type="checkbox" checked={task.completed} className="form-checkbox h-[20px] w-[20px] text-[#4F46E5] rounded-xl focus:ring-[#4F46E5]" />
                        <div className="flex flex-col gap-0.5">
                            <h3 className='text-[15px] font-medium text-[#4B5563] line-through'>{task.title}</h3>
                            <div className="flex items-center gap-3">
                                <p className='text-[12px] font-medium text-[#4B5563] flex items-center gap-1'>
                                    <LuClock4 className='w-[15px] h-[15px] text-[#4B5563]' /> {new Date(task.time).toLocaleString()}
                                </p>
                                <p className='text-[12px] font-medium text-[#4B5563] flex items-center gap-1'>
                                    <span className='w-[8px] h-[8px] rounded-full bg-[#4F46E5]'></span>
                                    {task.category}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-5">
                        <span className={`px-[8px] py-[4px] rounded-full text-[10px] font-medium ${task.priority === 'High' ? 'bg-[#FECACA] text-[#DC2626]' : task.priority === 'Medium' ? 'bg-[#FEF3C7] text-[#D97706]' : 'bg-[#DBEAFE] text-[#1D4ED8]'}`}>
                            {task.priority}
                        </span>
                        <button onClick={()=>deleteTask(task._id)} className="cursor-pointer text-[#4B5563] hover:text-[#DC2626]">
                            <BsTrash className='w-[14px] h-[14px]' />
                        </button>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  )
}

export default Completed