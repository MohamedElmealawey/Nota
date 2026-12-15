const Task = require("../models/Tasks");
const User = require("../models/User");

exports.addTask = async (req, res) => {
    try {
        const { title, priority, category, time } = req.body;
        const userId = req.userId || null; 

        if (!title) {
            return res.status(400).json({ success:false, message: "Title is required" });
        }
        if (!userId) {
            return res.status(401).json({success:false , message: "Unauthorized. User not found." });
        }

        const newTask = new Task({
            user: userId,
            title,
            priority,
            category,
            time
        });
        await User.findByIdAndUpdate(req.userId, { $push: { tasks: newTask._id } });
        const savedTask = await newTask.save();

        res.status(201).json({
            success:true,
            message: "Task added successfully",
            task: savedTask
        });

    } catch (error) {
        console.log(error.message);
        res.status(500).json({ message: "Server Error", error: error.message });
    }
}

exports.removeTask=async (req,res)=>{
    try{
        const {id}=req.params;

        const taskDeleted=await Task.findByIdAndDelete({_id:id});

        if(!taskDeleted){
            return res.status(400).json({ message: "There is no task with this id!" });
        }

        return res.status(200).json({
            success:true,
            message:"Task deleted"
        })

    }catch(error){
        console.log(error.message);
    }
}

exports.updateTask=async (req,res)=>{
    try{
        const { title, priority, category } = req.body;
        const {id}=req.params;

        const taskUpdated=await Task.findByIdAndUpdate({id},{
            title,
            priority,
            category
        });

        if(!taskUpdated){
            return res.status(400).json({ message: "There is no task with this id!" });
        }

        return res.status(200).json({
            success:true,
            message:"Task Updated successfully",
            taskUpdated
        })

    }catch(error){
        console.log(error.message);
    }
}

exports.getUserTasks=async(req,res)=>{
    try{
        const id=req.userId;
        const tasks = await Task.find({ user: id }).sort({ createdAt: -1 });

        if(!tasks){
            return res.status(400).json({
                success:false,
                message:"There is no tasks for this user"
            })
        }

        return res.status(200).json({
            success:true,
            tasks
        })
    }catch(error){
        console.log(error.message);
    }
}

exports.updatedStatus = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await Task.findById({ _id: id, user: req.userId });
    if (!task) {
      return res.status(404).json({ status: false, message: "Task not found" });
    }

    task.completed = !task.completed;
    await task.save();

    return res.status(200).json({
      status: true,
      message: task.completed ? "Task completed" : "Task marked as not completed",
      task,
    });
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({ status: false, message: error.message });
  }
};