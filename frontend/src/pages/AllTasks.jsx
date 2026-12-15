import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import AddTask from "../components/AddTask";
import Tasks from "../components/Tasks";
import { TaskContext } from "../context/TaskContext";

const AllTasks = () => {
  const { tasks } = useContext(TaskContext);
  const [activeType, setActiveType] = useState("all");
  const [activePriority, setActivePriority] = useState("All Properties");

  const types = ["all", "work", "personal", "study"];
  const properties = ["All Properties", "High", "Medium", "Low"];

  const byCategory =
    activeType === "all"
      ? tasks
      : tasks.filter(
          (task) => task.category?.toLowerCase() === activeType.toLowerCase()
        );

  const filteredTasks =
    activePriority === "All Properties"
      ? byCategory
      : byCategory.filter(
          (task) =>
            task.priority?.toLowerCase() === activePriority.toLowerCase()
        );

  const activeCount = filteredTasks.filter((t) => !t.isCompleted).length;
  const completedCount = filteredTasks.filter((t) => t.completed).length;

  return (
    <div className="w-full h-full flex flex-col bg-[#E5E7EB] gap-4">
      <div className="flex flex-col gap-3 w-full">
        <div className="flex flex-col w-full">
          <h2 className="text-[28px] font-bold text-[#111827]">All Tasks</h2>
          <div className="flex items-center justify-between">
            <p className="text-[14px] text-[#4B5563]">
              Complete backlog across Work, Personal, and Study
            </p>
            <span className="bg-[#EEF2FF] rounded-lg px-[12px] py-[4px] text-[12px] font-medium text-[#312E81]">
              {activeCount} active • {completedCount} completed
            </span>
          </div>

          <div className="flex items-center justify-between mt-3">
            <div className="flex gap-2">
              {types.map((type) => (
                <button
                  key={type}
                  onClick={() => setActiveType(type)}
                  className={
                    activeType === type
                      ? "bg-[#4F46E5] text-white rounded-full px-4 py-[6px] text-[13px] font-medium transition-colors capitalize"
                      : "bg-white border border-[#E5E7EB] text-[#4B5563] rounded-full px-4 py-[6px] text-[13px] font-medium hover:bg-gray-50 transition-colors capitalize"
                  }
                >
                  {type}
                </button>
              ))}
            </div>

            <div className="relative">
              <select
                value={activePriority}
                onChange={(e) => setActivePriority(e.target.value)}
                className="appearance-none bg-white border border-[#E5E7EB] rounded-full px-4 py-[6px] pr-8 text-[13px] font-medium text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#4F46E5] cursor-pointer shadow-sm"
              >
                {properties.map((property) => (
                  <option key={property} value={property}>
                    {property}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-[#4B5563]">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <AddTask />
        <Tasks tasks={filteredTasks} />
      </div>
    </div>
  );
};

export default AllTasks;