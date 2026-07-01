import React, { useEffect, useState, useMemo } from "react";
import {
  Container,
  Box,
  Typography,
  Stack,
  ToggleButtonGroup,
  ToggleButton,
  TextField,
  Alert,
  CircularProgress,
  InputAdornment,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import TodoForm from "./components/TodoForm.jsx";
import TodoList from "./components/TodoList.jsx";
import { getTodos, createTodo, updateTodo, deleteTodo } from "./api/todoApi.js";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all"); // all | completed | incomplete
  const [search, setSearch] = useState("");

  const fetchTodos = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await getTodos();
      setTodos(res.data);
    } catch (err) {
      setError("We couldn't load your todos. Is the backend running on port 5000?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleCreate = async (values) => {
    setError("");
    try {
      const res = await createTodo(values);
      setTodos((prev) => [...prev, res.data]);
    } catch (err) {
      setError(err.response?.data?.errors?.[0] || "Could not create that todo.");
    }
  };

  const handleUpdate = async (id, values) => {
    setError("");
    try {
      const res = await updateTodo(id, values);
      setTodos((prev) => prev.map((t) => (t.id === id ? res.data : t)));
    } catch (err) {
      setError(err.response?.data?.errors?.[0] || "Could not update that todo.");
    }
  };

  const handleToggleComplete = async (todo) => {
    setError("");
    try {
      const res = await updateTodo(todo.id, { completed: !todo.completed });
      setTodos((prev) => prev.map((t) => (t.id === todo.id ? res.data : t)));
    } catch (err) {
      setError("Could not update that todo's status.");
    }
  };

  const handleDelete = async (id) => {
    setError("");
    try {
      await deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError("Could not delete that todo.");
    }
  };

  const visibleTodos = useMemo(() => {
    return todos
      .filter((t) => {
        if (filter === "completed") return t.completed;
        if (filter === "incomplete") return !t.completed;
        return true;
      })
      .filter((t) => t.title.toLowerCase().includes(search.toLowerCase()));
  }, [todos, filter, search]);

  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(160deg, #fdf3f7 0%, #f3eefb 100%)",
        py: { xs: 4, md: 6 },
      }}
    >
      <Container maxWidth="sm">
        <Stack spacing={3}>
          <Box sx={{ textAlign: "center" }}>
            <Typography variant="h4" color="primary.dark">
              🌸 Petal Tasks
            </Typography>
            <Typography variant="body2" color="text.secondary">
              A gentle little place to keep track of your day
            </Typography>
            {!loading && (
              <Typography variant="caption" color="text.secondary">
                {completedCount} of {todos.length} tasks completed
              </Typography>
            )}
          </Box>

          {error && <Alert severity="error">{error}</Alert>}

          <TodoForm onSubmit={handleCreate} submitLabel="Add todo" />

          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} alignItems="center">
            <ToggleButtonGroup
              value={filter}
              exclusive
              onChange={(e, val) => val && setFilter(val)}
              size="small"
              color="primary"
            >
              <ToggleButton value="all">All</ToggleButton>
              <ToggleButton value="incomplete">Active</ToggleButton>
              <ToggleButton value="completed">Done</ToggleButton>
            </ToggleButtonGroup>

            <TextField
              size="small"
              placeholder="Search todos..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              fullWidth
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                ),
              }}
            />
          </Stack>

          {loading ? (
            <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
              <CircularProgress color="secondary" />
            </Box>
          ) : (
            <TodoList
              todos={visibleTodos}
              onToggleComplete={handleToggleComplete}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          )}
        </Stack>
      </Container>
    </Box>
  );
}
