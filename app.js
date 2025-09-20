const express = require("express");
const app = express();
app.use(express.json());

let todos = [];
const serverStartTime = Date.now();


app.get("/about", (req, res) => {
  res.json({ company: "Web Plus Academy", service: "Backend Training" });
});

app.get("/search", (req, res) => {
  const { q } = req.query;
  if (!q) return res.status(400).json({ error: "Please provide a search keyword using ?q=" });
  res.json({ result: `You searched for ${q}` });
});


app.post("/welcome", (req, res) => {
  const { username } = req.body;
  if (!username) return res.status(400).json({ error: "Username is required." });
  res.send(`Welcome, ${username}!`);
});

app.post("/add", (req, res) => {
  const { a, b } = req.body;
  if (typeof a !== "number" || typeof b !== "number") {
    return res.status(400).json({ error: "Please provide valid numbers." });
  }
  res.json({ sum: a + b });
});

app.post("/multiply", (req, res) => {
  const { a, b } = req.body;
  if (typeof a !== "number" || typeof b !== "number") {
    return res.status(400).json({ error: "Please provide valid numbers." });
  }
  res.json({ product: a * b });
});

app.post("/todos", (req, res) => {
  const { id, task, status } = req.body;
  if (!id || !task || !status) {
    return res.status(400).json({ error: "Provide id, task, and status." });
  }
  todos.push({ id, task, status });
  res.json({ message: "Task added", todos });
});


app.get("/todos", (req, res) => {
  res.json({ todos });
});

app.put("/todos/:id", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const todo = todos.find(t => t.id == id);
  if (!todo) return res.status(404).json({ error: "Task not found." });
  if (!status) return res.status(400).json({ error: "New status is required." });
  todo.status = status;
  res.json({ message: "Task updated", todo });
});


app.delete("/todos/:id", (req, res) => {
  const { id } = req.params;
  const index = todos.findIndex(t => t.id == id);
  if (index === -1) return res.status(404).json({ error: "Task not found." });
  const removed = todos.splice(index, 1);
  res.json({ message: "Task deleted", removed });
});


app.get("/health", (req, res) => {
  const uptimeSeconds = Math.floor((Date.now() - serverStartTime) / 1000);
  res.json({ status: "ok", uptime: `${uptimeSeconds} seconds` });
});


const PORT = 3000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
