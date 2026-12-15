import { useContext, useState } from "react";
import { FaPlus } from "react-icons/fa";
import { TaskContext } from "../context/TaskContext";

const AddTask = () => {
  const { addTask, updateTask, isLoading, status } = useContext(TaskContext);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("work");
  const [priority, setPriority] = useState("low");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if(status==="add"){
      if (!title.trim()) return;
      await addTask({ title:title.trim(), priority, category });
      setTitle("");
    }else{
      if (!title.trim()) return;
      await updateTask({title:title.trim(),priority,category});
      setTitle("");
    }

  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center justify-between px-[18px] py-[12px] bg-white rounded-lg w-full gap-3 flex-wrap sm:flex-nowrap"
    >
      <input
        type="text"
        name="title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a new task..."
        className="bg-[#F9FAFB] h-10 rounded-lg flex-1 min-w-0 border border-[#E5E7EB] px-3 text-sm focus:outline-none"
      />

      <div className="flex items-center gap-3 shrink-0">
        <select
          name="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="bg-[#F9FAFB] h-10 outline-none border border-[#E5E7EB] px-3 rounded-lg text-sm"
        >
          <option value="work">Work</option>
          <option value="personal">Personal</option>
          <option value="study">Study</option>
        </select>

        <select
          name="priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="bg-[#F9FAFB] h-10 outline-none border border-[#E5E7EB] px-3 rounded-lg text-sm"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <button
          type="submit"
          disabled={isLoading}
          className="flex items-center gap-2 bg-[#4F46E5] text-white cursor-pointer px-3 h-10 rounded-lg hover:bg-[#2563EB] transition-colors shrink-0 disabled:opacity-60"
        >
          <FaPlus className="w-[18px] h-[18px]" />
          <span className="text-sm font-semibold">
            {isLoading
              ? "Adding..."
              : status === "add"
                ? "Add Task"
                : "Update Task"}
          </span>        
        </button>
      </div>
    </form>
  );
};

export default AddTask;