let tasks = [
  { id: 1, title: "Learn Node.js", completed: false },
  { id: 2, title: "Build API", completed: true }
];

const getAllTasks = () => tasks;

const getTaskById = (id) => tasks.find(task => task.id === id);

const addTask = (newTask) => {
  tasks.push(newTask);
  return newTask;
};

const updateTask = (id, updatedData) => {
  const index = tasks.findIndex(task => task.id === id);
  if (index !== -1) {
    tasks[index] = { ...tasks[index], ...updatedData };
    return tasks[index];
  }
  return null;
};

const deleteTask = (id) => {
  tasks = tasks.filter(task => task.id !== id);
};

module.exports = {
  getAllTasks,
  getTaskById,
  addTask,
  updateTask,
  deleteTask
};