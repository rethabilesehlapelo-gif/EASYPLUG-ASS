const express = require("express");
const { v4: uuidv4 } = require("uuid");
const { readTodos, writeTodos } = require("../data/store");
const { createTodoSchema, updateTodoSchema } = require("../validation");

const router = express.Router();

// GET /api/todos - retrieve all todo items
router.get("/", (req, res) => {
  const todos = readTodos();
  res.status(200).json(todos);
});

// GET /api/todos/:id - retrieve one todo item
router.get("/:id", (req, res) => {
  const todos = readTodos();
  const todo = todos.find((t) => t.id === req.params.id);

  if (!todo) {
    return res.status(404).json({ message: "We couldn't find that todo \u{1F940}" });
  }

  res.status(200).json(todo);
});

// POST /api/todos - create a new todo item
router.post("/", async (req, res) => {
  try {
    const validated = await createTodoSchema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    const newTodo = {
      id: uuidv4(),
      title: validated.title,
      description: validated.description || "",
      completed: validated.completed || false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const todos = readTodos();
    todos.push(newTodo);
    writeTodos(todos);

    res.status(201).json(newTodo);
  } catch (err) {
    res.status(400).json({ message: "Validation failed", errors: err.errors || [err.message] });
  }
});

// PUT/PATCH /api/todos/:id - update an existing todo item
async function updateHandler(req, res) {
  try {
    const validated = await updateTodoSchema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    const todos = readTodos();
    const index = todos.findIndex((t) => t.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ message: "We couldn't find that todo \u{1F940}" });
    }

    const existing = todos[index];
    const updated = {
      ...existing,
      ...validated,
      updatedAt: new Date().toISOString(),
    };

    todos[index] = updated;
    writeTodos(todos);

    res.status(200).json(updated);
  } catch (err) {
    res.status(400).json({ message: "Validation failed", errors: err.errors || [err.message] });
  }
}

router.put("/:id", updateHandler);
router.patch("/:id", updateHandler);

// DELETE /api/todos/:id - delete a todo item
router.delete("/:id", (req, res) => {
  const todos = readTodos();
  const index = todos.findIndex((t) => t.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "We couldn't find that todo \u{1F940}" });
  }

  const [removed] = todos.splice(index, 1);
  writeTodos(todos);

  res.status(200).json({ message: "Todo deleted successfully \u{1F338}", todo: removed });
});

module.exports = router;
