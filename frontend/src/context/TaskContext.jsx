import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import {toast} from "react-toastify";
import { AuthContext } from "./AuthContext";

export const TaskContext=createContext();
const TaskContextProvider=({children})=>{
    const URL=import.meta.env.VITE_BACKEND_URI;
    const {token}=useContext(AuthContext);
    const [tasks, setTasks] = useState([]);
    const [isLoading,setIsLoading]=useState(false);
    const [searchVal, setSearchVal] = useState("");
    const [status,setStatus]=useState("add");
    const [editingTask, setEditingTask] = useState(null);

    const visibleTasks = searchVal.trim()
    ? tasks.filter((task) =>
        task.title.toLowerCase().includes(searchVal.trim().toLowerCase())
        )
    : tasks;

    const addTask=async({title, priority, category})=>{
        setIsLoading(true);
        try{
            const {data}=await axios.post(`${URL}/task/add`,{
                title,
                priority,
                category
            },{ headers: { Authorization: `Bearer ${token}` } });

            if(!data.success){
                toast.error(data.message);
            }
            toast.success(data.message)
            getUserTasks();
        }catch(error){
            console.log(error.message);
        }finally{
            setIsLoading(false);
        }
    }

    const getUserTasks = async () => {
        setIsLoading(true);
        try {
            const { data } = await axios.get(`${URL}/task/userTasks`, {
            headers: { Authorization: `Bearer ${token}` },
            });
            if (data.success) setTasks(data.tasks);
            else toast.error(data.message);
        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
        } finally {
            setIsLoading(false);
        }
    };

    const updateTaskStatus=async(id)=>{
        try{
            const {data}=await axios.patch(`${URL}/task/updateStatus/${id}`,{},
                { headers: { Authorization: `Bearer ${token}` } }
            );
            if (data.status) {
                setTasks((prev) => prev.map((t) => (t._id === id ? data.task : t)));
                toast.success(data.message);
            }
        }catch(error){
            console.log(error.message)
        }
    }

    const deleteTask = async (id) => {
        if (!window.confirm("Are you sure?")) return;

        try {
            const { data } = await axios.delete(`${URL}/task/delete/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
            });

            if (data.success) {
                toast.success(data.message);
                setTasks((prev) => prev.filter((t) => t._id !== id));
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
        }
    };

    const startEdit = (task) => {
  setEditingTask(task);
  setStatus("update");
    };

    const cancelEdit = () => {
  setEditingTask(null);
  setStatus("add");
    };

    const updateTask = async ({ id, title, priority, category }) => {
    try {
        const { data } = await axios.post(
        `${URL}/task/update/${id}`,
        { title, priority, category },
        { headers: { Authorization: `Bearer ${token}` } }
        );

        if (!data.success) {
        toast.error(data.message);
        return false;
        }

        toast.success(data.message);
        await getUserTasks();
        return true;
    } catch (error) {
        toast.error(error.response?.data?.message || error.message);
        return false;
    }
    };

    useEffect(() => {
        if (token) getUserTasks();
    }, [token]);
    return(
        <TaskContext.Provider value={{status,startEdit,cancelEdit,addTask,updateTask,isLoading,tasks:visibleTasks,setSearchVal,searchVal,updateTaskStatus,deleteTask}}>
            {children}
        </TaskContext.Provider>
    )
}

export default TaskContextProvider