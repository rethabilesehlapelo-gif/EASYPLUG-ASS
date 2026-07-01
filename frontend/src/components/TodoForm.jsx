import React, { useEffect, useState } from "react";
import {
  Box,
  TextField,
  Button,
  Paper,
  Typography,
  Stack,
} from "@mui/material";
import LocalFloristIcon from "@mui/icons-material/LocalFlorist";

// Controlled form used for both creating a new todo and editing an
// existing one. When `initialValues` is provided, the form behaves
// as an edit form; otherwise it behaves as a create form.
export default function TodoForm({ initialValues, onSubmit, onCancel, submitLabel }) {
  const [title, setTitle] = useState(initialValues?.title || "");
  const [description, setDescription] = useState(initialValues?.description || "");
  const [error, setError] = useState("");

  useEffect(() => {
    setTitle(initialValues?.title || "");
    setDescription(initialValues?.description || "");
  }, [initialValues]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Please give your todo a little title \u{1F33C}");
      return;
    }

    setError("");
    onSubmit({ title: title.trim(), description: description.trim() });

    if (!initialValues) {
      // Reset only for the "create" form, not when editing.
      setTitle("");
      setDescription("");
    }
  };

  return (
    <Paper
      component="form"
      onSubmit={handleSubmit}
      sx={{
        p: 3,
        borderRadius: 4,
        background: "linear-gradient(135deg, #fff 0%, #fdf0f5 100%)",
        border: "1px solid #f4c9dc",
      }}
    >
      <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
        <LocalFloristIcon color="primary" />
        <Typography variant="h6" color="text.primary">
          {initialValues ? "Edit your todo" : "Add a new todo"}
        </Typography>
      </Stack>

      <Stack spacing={2}>
        <TextField
          label="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          error={Boolean(error)}
          helperText={error}
          fullWidth
        />
        <TextField
          label="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          fullWidth
          multiline
          minRows={2}
        />
        <Box sx={{ display: "flex", gap: 1.5, justifyContent: "flex-end" }}>
          {onCancel && (
            <Button onClick={onCancel} color="secondary" variant="outlined">
              Cancel
            </Button>
          )}
          <Button type="submit" variant="contained" color="primary">
            {submitLabel || "Add todo"}
          </Button>
        </Box>
      </Stack>
    </Paper>
  );
}
