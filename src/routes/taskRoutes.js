const express = require("express");

const {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

const router = express.Router();

// GET /api/tasks - get all tasks
router.get("/", getTasks);
// POST /api/tasks - create new task
router.post("/", createTask);
router.put("/:id", updateTask); // Update task
router.delete("/:id", deleteTask);
module.exports = router;
