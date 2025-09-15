const Task = require("../models/Task");


// get all tasks
const getTasks = async(req , res) => {
    try{
        const tasks = await Task.find();
        res.json(tasks);
    } catch (error){
        res.status(500).json({message : error.message});

    }
};

// create a new task 

const createTask = async (req , res) => {

    try{
        const task = new Task({
            title : req.body.title,
            description : req.body.description,
        });
        const savedTask =await task.save();
        res.status(201).json(savedTask);
    }catch (error){
         res.status(500).json({message : error.message});

    }
};


// Update a task by ID
const updateTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


// Delete a task by ID
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


module.exports = {getTasks , createTask , updateTask , deleteTask };