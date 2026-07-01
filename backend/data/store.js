const fs = require("fs");
const path = require("path");

// We use a simple JSON file as our "database" so data survives server restarts,
// without needing to install or configure an actual database engine.
const DATA_FILE = path.join(__dirname, "todos.json");

function readTodos() {
  try {
    const raw = fs.readFileSync(DATA_FILE, "utf-8");
    return JSON.parse(raw);
  } catch (err) {
    // If the file doesn't exist yet, start with an empty list.
    return [];
  }
}

function writeTodos(todos) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2), "utf-8");
}

module.exports = { readTodos, writeTodos };
