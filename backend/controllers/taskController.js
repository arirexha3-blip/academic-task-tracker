const asyncHandler = require("express-async-handler");
const Task = require("../models/taskModel");
const User = require("../models/userModel");

const getTasks = asyncHandler(async (req, res) => {
  const tasks = await Task.find({ user: req.user.id }).sort({ createdAt: -1 });

  res.status(200).json(tasks);
});

const createTask = asyncHandler(async (req, res) => {
  const { title, description, status, priority, deadline, category } = req.body;

  if (!title || !description) {
    res.status(400);
    throw new Error("Title and description are required");
  }

  const task = await Task.create({
    title,
    description,
    status,
    priority,
    deadline,
    category,
    user: req.user.id,
  });

  res.status(201).json(task);
});

const updateTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error("Task not found");
  }

  const user = await User.findById(req.user.id);

  if (!user) {
    res.status(401);
    throw new Error("User not found");
  }

  if (task.user.toString() !== user.id) {
    res.status(403);
    throw new Error("You are not allowed to update this task");
  }

  const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json(updatedTask);
});

const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error("Task not found");
  }

  if (task.user.toString() !== req.user.id) {
    res.status(403);
    throw new Error("You are not allowed to delete this task");
  }

  await task.deleteOne();

  res.status(200).json({
    message: "Task deleted successfully",
    deletedId: req.params.id,
  });
});

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
};