import React, { useEffect, useState } from "react";
import {
  Box,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  Stack,
  Alert,
} from "@mui/material";
import { formatLocalDate } from "../utils";

/**
 * TaskForm supports both create and update.
 * Props:
 * - onCreate(data) -> for creating
 * - existing {task} -> if editing
 * - onUpdate(id, data) -> to update
 * - onCancel() -> cancel editing
 */

export default function TaskForm({ onCreate, existing, onUpdate, onCancel }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [completed, setCompleted] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (existing) {
      setTitle(existing.title || "");
      setDescription(existing.description || "");
      setDueDate(existing.dueDate ? formatLocalDate(existing.dueDate) : "");
      setCompleted(Boolean(existing.completed));
      setErrors({});
    }
  }, [existing]);

  const validate = () => {
    const errs = {};
    if (!title || title.trim().length === 0) errs.title = "Title required";
    if (title && title.length > 200) errs.title = "Title too long (max 200)";
    if (description && description.length > 1000)
      errs.description = "Description too long (max 1000)";
    if (dueDate && !/^\d{4}-\d{2}-\d{2}$/.test(dueDate))
      errs.dueDate = "Invalid date";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  useEffect(() => {
    validate();
  }, [title, description, dueDate]);

  const reset = () => {
    setTitle("");
    setDescription("");
    setDueDate("");
    setCompleted(false);
    setErrors({});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    const payload = {
      title: title.trim(),
      description: description.trim() || undefined,
    };
    if (dueDate) payload.dueDate = dueDate;
    if (existing) payload.completed = completed;

    try {
      if (existing && onUpdate) {
        await onUpdate(existing._id, payload);
      } else if (onCreate) {
        await onCreate(payload);
        reset();
      }
    } catch (err) {
      if (err.response?.data?.errors) {
        const backendErrors = {};
        err.response.data.errors.forEach((e) => {
          backendErrors[e.param || "general"] = e.msg;
        });
        setErrors(backendErrors);
      } else {
        setErrors({ general: "An error occurred" });
      }
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
      {errors.general && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {errors.general}
        </Alert>
      )}

      <Stack spacing={2}>
        <TextField
          label="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          error={!!errors.title}
          helperText={errors.title}
          fullWidth
        />

        <TextField
          label="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          multiline
          rows={3}
          error={!!errors.description}
          helperText={errors.description}
          fullWidth
        />

        <Stack direction="row" spacing={2} alignItems="center">
          <TextField
            label="Due Date"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            error={!!errors.dueDate}
            helperText={errors.dueDate}
            InputLabelProps={{ shrink: true }}
            sx={{ flex: 1 }}
          />

          {existing && (
            <FormControlLabel
              control={
                <Checkbox
                  checked={completed}
                  onChange={(e) => setCompleted(e.target.checked)}
                />
              }
              label="Completed"
            />
          )}
        </Stack>

        <Stack direction="row" spacing={2}>
          <Button variant="contained" type="submit">
            {existing ? "Update Task" : "Add Task"}
          </Button>

          {existing && (
            <Button variant="outlined" onClick={onCancel}>
              Cancel
            </Button>
          )}
        </Stack>
      </Stack>
    </Box>
  );
}
