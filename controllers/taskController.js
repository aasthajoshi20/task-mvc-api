const taskModel = require('../models/taskModel');

exports.getTasks = (req, res) => {
  res.json({
    success: true,
    data: taskModel.getAllTasks()
  });
};

exports.getTask = (req, res) => {
  const task = taskModel.getTaskById(parseInt(req.params.id));
  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }
  res.json(task);
};

exports.createTask = (req, res) => {
  const newTask = {
    id: Date.now(),
    title: req.body.title,
    completed: false
  };
  taskModel.addTask(newTask);
  res.status(201).json(newTask);
};

exports.updateTask = (req, res) => {
  const updated = taskModel.updateTask(parseInt(req.params.id), req.body);
  if (!updated) {
    return res.status(404).json({ message: "Task not found" });
  }
  res.json(updated);
};

exports.deleteTask = (req, res) => {
  taskModel.deleteTask(parseInt(req.params.id));
  res.json({ message: "Task deleted successfully" });
};