const express = require("express");
const app = express();

app.use(express.json());

let tasks = [
  { id: 1, title: "Estudar Git no VS Code", done: false },
  { id: 2, title: "Criar mini API", done: true },
];

// listar tarefas
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// criar tarefa
app.post("/tasks", (req, res) => {
  const { title } = req.body;

  const newTask = {
    id: Date.now(),
    title,
    done: false
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// alternar status da tarefa
app.patch("/tasks/:id/toggle", (req, res) => {
  const id = Number(req.params.id);

  const task = tasks.find(t => t.id === id);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  task.done = !task.done;

  res.json(task);
});

// deletar tarefa
app.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);

  tasks = tasks.filter(t => t.id !== id);

  res.status(204).send();
});

// endpoint healthcheck
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(3000, () => {
  console.log("API rodando em http://localhost:3000");
});
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Mini API de Tarefas funcionando 🚀");
});