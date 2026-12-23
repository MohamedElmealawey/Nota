import React, { useContext } from "react";
import Avatar from "../assets/images.jpg";
import { AuthContext } from "../context/AuthContext";
import { TaskContext } from "../context/TaskContext";

const Profile = () => {
  const { user, logout } = useContext(AuthContext);
  const { tasks } = useContext(TaskContext);

  const userData = JSON.parse(user) || {};
  const completed = tasks.filter((task) => task.completed).length;
  const pending = tasks.length - completed;
  const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;

  const details = [
    { label: "Full name", value: userData.fullName },
    { label: "Email", value: userData.email },
  ];

  const stats = [
    { label: "All tasks", value: tasks.length },
    { label: "Completed", value: completed },
    { label: "Pending", value: pending },
  ];

  const card =
    "bg-white border border-[#E5E7EB] rounded-xl p-4 sm:p-6";

  return (
    <div className="w-full flex flex-col gap-4 text-[#111827]">
      <div className={`${card} flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left`}>
        <img src={Avatar} alt="Avatar" className="w-[88px] h-[88px] rounded-full object-cover border-2 border-[#4F46E5]" />
        <div className="min-w-0">
          <h1 className="text-xl font-semibold break-words">{userData.fullName || "User"}</h1>
          <p className="text-sm text-[#6B7280] break-all">{userData.email}</p>
        </div>
      </div>

      <div className={card}>
        <h2 className="font-semibold mb-3">Personal information</h2>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {details.map((item) => (
            <div key={item.label}>
              <dt className="text-xs text-[#6B7280]">{item.label}</dt>
              <dd className="text-sm font-medium break-all">{item.value || "Not provided"}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className={card}>
        <h2 className="font-semibold mb-3">Task progress</h2>
        <div className="grid grid-cols-3 gap-2 text-center">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-lg bg-[#EEF2FF] p-3">
              <p className="text-2xl font-semibold text-[#4F46E5]">{stat.value}</p>
              <p className="text-xs">{stat.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 h-2 rounded-full bg-[#E5E7EB] overflow-hidden">
          <div className="h-full bg-[#4F46E5]" style={{ width: `${progress}%` }} />
        </div>
        <p className="mt-1 text-xs text-[#6B7280]">{progress}% completed</p>
      </div>

      <button onClick={logout} className="self-stretch sm:self-end px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white text-sm font-medium">
        Logout
      </button>
    </div>
  );
};

export default Profile;
