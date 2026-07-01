import React from "react";
import { Stack, Typography, Box } from "@mui/material";
import TodoItem from "./TodoItem.jsx";

export default function TodoList({ todos, onToggleComplete, onUpdate, onDelete }) {
  if (todos.length === 0) {
    return (
      <Box sx={{ textAlign: "center", py: 6 }}>
        <Typography variant="h2" sx={{ mb: 1 }}>
          🌷
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Nothing here yet
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Add your first little todo above to get started.
        </Typography>
      </Box>
    );
  }

  return (
    <Stack spacing={1.5}>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggleComplete={onToggleComplete}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </Stack>
  );
}
