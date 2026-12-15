const express=require("express");
const { addTask, removeTask, updateTask, getUserTasks, updatedStatus } = require("../controllers/tasksControllers");
const { isAuth } = require("../middleware/Auth");
const taskRouter=express.Router();

taskRouter.post("/add",isAuth,addTask);
taskRouter.delete("/delete/:id",isAuth,removeTask);
taskRouter.patch("/update/:id",isAuth,updateTask);
taskRouter.get("/userTasks",isAuth,getUserTasks);
taskRouter.patch("/updateStatus/:id",isAuth,updatedStatus);

module.exports=taskRouter;