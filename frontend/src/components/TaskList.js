import React, { useEffect, useState } from "react";
import api from "../api";

import TaskForm from "./TaskForm";
import TaskItem from "./TaskItem";


import {
  Box,
  Stack,
  Typography,
  Divider,
  Alert,
  Paper,
  CircularProgress,
  Fade,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button
} from "@mui/material";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingTask, setEditingTask] = useState(null);
  const [confirmDeleteTask, setConfirmDeleteTask] = useState(null);
  const [error, setError] = useState(null);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await api.get("/tasks");
      setTasks(res.data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Could not fetch tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleCreate = async (data) => {
    try {
      const res = await api.post("/tasks", data);
      setTasks((prev) => [res.data, ...prev]);
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const handleUpdate = async (id, data) => {
    try {
      const res = await api.put(`/tasks/${id}`, data);
      setTasks((prev) => prev.map((t) => (t._id === id ? res.data : t)));
      setEditingTask(null);
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      console.error(err);
      alert("Could not delete");
    }
  };

  const toggleComplete = async (task) => {
    try {
      const res = await api.put(`/tasks/${task._id}`, {
        completed: !task.completed,
      });
      setTasks((prev) => prev.map((t) => (t._id === task._id ? res.data : t)));
    } catch (err) {
      console.error(err);
      alert("Could not update task status");
    }
  };

  return (
    <Box sx={{ mt: 2 }}>
      {/* CREATE FORM */}
      <Paper sx={{ p: 2, mb: 3 }} elevation={2}>
        <Typography variant="h6" gutterBottom>
          Add Task
        </Typography>
        <TaskForm onCreate={handleCreate} />
      </Paper>

      <Divider sx={{ mb: 3 }} />

      {/* HEADER */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mb: 2 }}
      >
        <Typography variant="h5">Tasks</Typography>
        <Typography variant="body2" color="text.secondary">
          {tasks.length} total
        </Typography>
      </Stack>

      {/* LOADING STATE */}
      {loading && (
        <Stack alignItems="center" sx={{ py: 5 }}>
          <CircularProgress />
          <Typography variant="body2" sx={{ mt: 1 }}>
            Loading tasks…
          </Typography>
        </Stack>
      )}

      {/* ERROR */}
      {!loading && error && <Alert severity="error">{error}</Alert>}

      {/* EMPTY LIST */}
      {!loading && !error && tasks.length === 0 && (
        <Alert severity="info" sx={{ mt: 2 }}>
          No tasks yet. Add one above.
        </Alert>
      )}

      {/* TASK LIST */}
      {!loading && tasks.length > 0 && (
        <Stack spacing={2} sx={{ mt: 1 }}>
          {tasks.map((task) => (
            <Fade in={true} key={task._id}>
              <div>
                <TaskItem
                  task={task}
                  onEdit={() => setEditingTask(task)}
                  onDelete={() => setConfirmDeleteTask(task)}
                  onToggle={() => toggleComplete(task)}
                />
              </div>
            </Fade>
          ))}
        </Stack>
      )}

      {/* 🔥 EDIT TASK MODAL */}
      <Dialog
        open={Boolean(editingTask)}
        onClose={() => setEditingTask(null)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Edit Task</DialogTitle>

        <DialogContent dividers>
          {editingTask && (
            <TaskForm
              existing={editingTask}
              onUpdate={handleUpdate}
              onCancel={() => setEditingTask(null)}
            />
          )}
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setEditingTask(null)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* 🔥 DELETE CONFIRMATION MODAL */}
      <Dialog
        open={Boolean(confirmDeleteTask)}
        onClose={() => setConfirmDeleteTask(null)}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>Delete Task</DialogTitle>

        <DialogContent dividers>
          <Typography>
            Are you sure you want to delete{" "}
            <strong>{confirmDeleteTask?.title}</strong>?
          </Typography>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setConfirmDeleteTask(null)}>Cancel</Button>

          <Button
            color="error"
            variant="contained"
            onClick={() => {
              handleDelete(confirmDeleteTask._id);
              setConfirmDeleteTask(null);
            }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
