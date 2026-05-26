const Task = require("../models/Task");

const createTask = async (req, res) => {
  const task = await Task.create({ ...req.body, project: req.body.project, assignedTo: req.user._id });
  res.json(task);
};

const getTasks = async (req, res) => {
  const tasks = await Task.find({ project: req.query.project }).populate("assignedTo", "name email");
  res.json(tasks);
};

const updateTask = async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (task) {
    Object.assign(task, req.body);
    await task.save();
    res.json(task);
  } else {
    res.status(404).json({ message: "Task not found" });
  }
};

module.exports = { createTask, getTasks, updateTask };
