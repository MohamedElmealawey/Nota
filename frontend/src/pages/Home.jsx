import React, { useContext } from 'react'
import AddTask from '../components/AddTask'
import Tasks from '../components/Tasks'
import { TaskContext } from '../context/TaskContext'
import { AuthContext } from '../context/AuthContext'

const Home = () => {
  const {tasks}=useContext(TaskContext);
  const {user}=useContext(AuthContext);
  const todayTasks=tasks.filter((task)=>new Date(task.time).toDateString() === new Date().toDateString());
  const completedTasks=todayTasks.filter((task)=>task.completed);
  const date = new Date();
  const period = date.getHours() >= 12 ? 'PM' : 'AM';
  
  const percentage = todayTasks.length
  ? Math.round((completedTasks.length / todayTasks.length) * 100)
  : 0;
  return (
    <div className='w-full h-full flex flex-col bg-[#E5E7EB] gap-4'>
      <div className="flex flex-col gap-3 w-full">
        <div className="flex flex-col w-full">
          <h2 className='text-[28px] font-bold text-[#111827]'>{period ==="AM" ? "Good mornning" : "Good evening"}, {JSON.parse(user).fullName}</h2>
          <div className="flex items-center justify-between">
            <p className='text-[14px] text-[#4B5563]'>{
              new Date().toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
            <span className='bg-[#EEF2FF] rounded-lg px-[12px] py-[4px] text-[12px] font-medium text-[#312E81]'>Showing: Today</span>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-3 w-full bg-[#FFFFFF] px-[18px] py-[12px] rounded-lg ">
        <div className="flex items-center justify-between w-full">
          <div className="flex flex-col gap-3">
            <h2 className='text-[16px] font-semibold text-[#111827]'>Daily Progress</h2>
            <span className='text-[14px] text-[#4B5563]'>{completedTasks.length} of {todayTasks.length} tasks completed</span>
          </div>
          <p className='text-[20px] font-semibold text-[#4F46E5]'>{percentage}%</p>
        </div>
        <div className='flex w-full bg-[#F3F4F6] h-[10px] rounded-lg relative'>
          <div className="absolute bg-[#4F46E5] h-full rounded-lg top-0 left-0" style={{ width: `${percentage}%` }}></div>
        </div>
      </div>
      <AddTask/>
      <Tasks tasks={todayTasks}/>
    </div>
  )
}

export default Home