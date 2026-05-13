const express = require('express');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory tasks
let tasks = [
  {
    id: 1,
    text: 'Reading books',
    category: 'School',
    priority: 'Medium',
    completed: false,
    timer: { duration: 0, remaining: 0, running: false },
  },
];

// Root route
app.get('/', (req, res) => {
  res.send('Task Manager API is running');
});

// Get all tasks
app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

// Add a new task
app.post('/api/tasks', (req, res) => {
  const { text, category, priority, timer } = req.body;

  if (!text) {
    return res.status(400).json({ message: 'Task text is required' });
  }

  const newTask = {
    id: tasks.length ? tasks[tasks.length - 1].id + 1 : 1,
    text,
    category: category || 'Personal',
    priority: priority || 'Low',
    completed: false,
    timer: {
      duration: timer?.duration || 0,
      remaining: timer?.remaining || 0,
      running: false,
    },
  };

  tasks.push(newTask);

  res.status(201).json({
    message: 'Task added successfully',
    data: newTask,
  });
});

// Update task
app.put('/api/tasks/:id', (req, res) => {
  const task = tasks.find((t) => t.id == req.params.id);

  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  const { text, category, priority, completed, timer } = req.body;

  task.text = text || task.text;
  task.category = category || task.category;
  task.priority = priority || task.priority;
  if (completed !== undefined) task.completed = completed;
  if (timer) {
    task.timer.duration = timer.duration ?? task.timer.duration;
    task.timer.remaining = timer.remaining ?? task.timer.remaining;
    task.timer.running = timer.running ?? task.timer.running;
  }

  res.json({ message: 'Task updated successfully', data: task });
});

// Delete task
app.delete('/api/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const exists = tasks.find((t) => t.id === id);

  if (!exists) {
    return res.status(404).json({ message: 'Task not found' });
  }

  tasks = tasks.filter((t) => t.id !== id);

  res.json({ message: 'Task deleted successfully', data: tasks });
});

// Toggle completed
app.patch('/api/tasks/:id/toggle', (req, res) => {
  const task = tasks.find((t) => t.id == req.params.id);

  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  task.completed = !task.completed;

  res.json({ message: 'Task status updated', data: task });
});

// Get categories (mock API)
app.get('/api/categories', (req, res) => {
  const categories = ['School', 'Work', 'Personal', 'Shopping', 'Others'];
  res.json(categories);
});

// Start server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});