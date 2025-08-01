const express = require('express');
const path = require('path');
const app = express();

let todos = []; // In-memory storage (for demo)

app.use(express.static('public')); // Serve index.html
app.use(express.json()); // Parse JSON body

// Handle POST request to add todo
app.post('/todos', (req, res) => {
  const { task } = req.body;

  if (!task || task.trim() === "") {
    return res.status(400).json({ success: false, message: "Task is empty" });
  }

  todos.push(task.trim());
  console.log("✅ New task added:", task);
  res.json({ success: true });
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
