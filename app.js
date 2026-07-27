const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const swaggerDocument = YAML.load('./swagger.yaml');

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// ================= Memory Data =================
let tasks = [
  { id: 1, title: "Watch the W2 lecture", done: true },
  { id: 2, title: "Read MDN: How the web works", done: false }
];
let nextId = 3;

// ================= Stage 1: Front Door =================
app.get('/', (req, res) => {
  res.status(200).json({
    message: "Welcome to the Task Manager API",
    version: "1.0.0",
    status: "Active"
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({
    status: "OK",
    uptime: process.uptime()
  });
});

// ================= Stage 2: Read Tasks =================
app.get('/tasks', (req, res) => {
  res.status(200).json(tasks);
});

app.get('/tasks/:id', (req, res) => {
  const taskId = parseInt(req.params.id);
  const task = tasks.find(t => t.id === taskId);

  if (!task) {
    return res.status(404).json({ error: `Task with id ${taskId} not found` });
  }

  res.status(200).json(task);
});

// ================= Stage 3: Create Task =================
app.post('/tasks', (req, res) => {
  const { title } = req.body;

  if (!title || title.trim() === '') {
    return res.status(400).json({ error: "title is required" });
  }

  const newTask = {
    id: nextId++,
    title: title.trim(),
    done: false
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// ================= Stage 4: Update & Delete =================

// PATCH /tasks/:id 
app.patch('/tasks/:id', (req, res) => {
  const taskId = parseInt(req.params.id);
  const task = tasks.find(t => t.id === taskId);

  if (!task) {
    return res.status(404).json({ error: `Task with id ${taskId} not found` });
  }

  const { title, done } = req.body;

  if (title === undefined && done === undefined) {
    return res.status(400).json({ error: "At least one field (title or done) must be provided for update" });
  }

  if (title !== undefined) {
    if (typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({ error: "title cannot be empty" });
    }
    task.title = title.trim();
  }

  if (done !== undefined) {
    if (typeof done !== 'boolean') {
      return res.status(400).json({ error: "done must be a boolean (true or false)" });
    }
    task.done = done;
  }

  res.status(200).json(task);
});

// DELETE /tasks/:id 
app.delete('/tasks/:id', (req, res) => {
  const taskId = parseInt(req.params.id);
  const taskIndex = tasks.findIndex(t => t.id === taskId);

  if (taskIndex === -1) {
    return res.status(404).json({ error: `Task with id ${taskId} not found` });
  }

  tasks.splice(taskIndex, 1);
  res.status(204).send(); // 204 No Content
});

// Swagger Documentation
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

