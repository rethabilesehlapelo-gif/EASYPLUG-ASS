import React, { useState } from "react";
import {
  Paper,
  Stack,
  Typography,
  Checkbox,
  IconButton,
  Chip,
  Box,
  Collapse,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/DeleteOutline";
import FavoriteIcon from "@mui/icons-material/Favorite";
import TodoForm from "./TodoForm.jsx";

export default function TodoItem({ todo, onToggleComplete, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);

  const handleUpdateSubmit = (values) => {
    onUpdate(todo.id, values);
    setIsEditing(false);
  };

  return (
    <Paper
      sx={{
        p: 2,
        borderRadius: 4,
        borderLeft: todo.completed ? "6px solid #7fc9a0" : "6px solid #e8a0bf",
        backgroundColor: todo.completed ? "#f3faf6" : "#ffffff",
        transition: "all 0.2s ease",
      }}
    >
      {isEditing ? (
        <TodoForm
          initialValues={todo}
          submitLabel="Save changes"
          onSubmit={handleUpdateSubmit}
          onCancel={() => setIsEditing(false)}
        />
      ) : (
        <Stack direction="row" spacing={1} alignItems="flex-start">
          <Checkbox
            checked={todo.completed}
            onChange={() => onToggleComplete(todo)}
            color="success"
            icon={<FavoriteIcon sx={{ color: "#e8a0bf" }} />}
            checkedIcon={<FavoriteIcon sx={{ color: "#7fc9a0" }} />}
          />
          <Box sx={{ flexGrow: 1 }}>
            <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
              <Typography
                variant="subtitle1"
                sx={{
                  textDecoration: todo.completed ? "line-through" : "none",
                  color: todo.completed ? "text.secondary" : "text.primary",
                  fontWeight: 600,
                }}
              >
                {todo.title}
              </Typography>
              {todo.completed && (
                <Chip label="Completed" size="small" color="success" />
              )}
            </Stack>
            {todo.description && (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                {todo.description}
              </Typography>
            )}
          </Box>
          <Stack direction="row">
            <IconButton onClick={() => setIsEditing(true)} size="small">
              <EditIcon fontSize="small" sx={{ color: "#b9a0e8" }} />
            </IconButton>
            <IconButton onClick={() => onDelete(todo.id)} size="small">
              <DeleteIcon fontSize="small" sx={{ color: "#e08aa8" }} />
            </IconButton>
          </Stack>
        </Stack>
      )}
    </Paper>
  );
}
