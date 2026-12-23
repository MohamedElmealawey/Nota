import { useContext, useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa";
import { TaskContext } from "../context/TaskContext";

const AddTask = () => {
  const { addTask, updateTask, isLoading, status, editingTask, cancelEdit } =
    useContext(TaskContext);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("");

  const isEditing = status !== "add";

  const resetForm = () => {
    setTitle("");
    setCategory("");
    setPriority("");
  };

  // fill the form with the task being edited
  useEffect(() => {
    if (!editingTask) return;
    setTitle(editingTask.title || "");
    setCategory((editingTask.category || "").toLowerCase());
    setPriority((editingTask.priority || "").toLowerCase());
  }, [editingTask]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const data = { title: title.trim(), category, priority };

    if (isEditing) {
      if (!editingTask) return;
      const ok = await updateTask({ id: editingTask._id ?? editingTask.id, ...data });
      if (!ok) return; // keep the values so the user can retry
      cancelEdit();
    } else {
      await addTask(data);
    }

    resetForm();
  };

  const handleCancel = () => {
    cancelEdit();
    resetForm();
  };

  const selectStyle =
    "bg-[#F9FAFB] h-10 outline-none border border-[#E5E7EB] px-3 rounded-lg text-sm flex-1 sm:flex-none";

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center justify-between px-[18px] py-[12px] bg-white rounded-lg w-full gap-3 flex-wrap lg:flex-nowrap"
    >
      <input
        type="text"
        name="title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a new task..."
        className="bg-[#F9FAFB] h-10 rounded-lg w-full lg:flex-1 min-w-0 border border-[#E5E7EB] px-3 text-sm focus:outline-none"
      />

      <div className="flex items-center gap-3 flex-wrap w-full lg:w-auto">
        <select
          name="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className={selectStyle}
        >
          <option value="">Category</option>
          <option value="work">Work</option>
          <option value="personal">Personal</option>
          <option value="study">Study</option>
        </select>

        <select
          name="priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className={selectStyle}
        >
          <option value="">Priority</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <button
          type="submit"
          disabled={isLoading}
          className="flex items-center justify-center gap-2 bg-[#4F46E5] text-white cursor-pointer px-3 h-10 rounded-lg hover:bg-[#2563EB] transition-colors w-full sm:w-auto disabled:opacity-60"
        >
          <FaPlus className="w-[18px] h-[18px]" />
          <span className="text-sm font-semibold">
            {isLoading ? "Saving..." : isEditing ? "Update Task" : "Add Task"}
          </span>
        </button>

        {isEditing && (
          <button
            type="button"
            onClick={handleCancel}
            className="h-10 px-3 rounded-lg border border-[#E5E7EB] text-sm cursor-pointer w-full sm:w-auto"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default AddTask;
