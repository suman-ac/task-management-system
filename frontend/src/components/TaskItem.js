import React from "react";
import {
  Card,
  CardContent,
  Checkbox,
  IconButton,
  Typography,
  Stack,
  Box,
  Tooltip,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { formatLocalDate } from "../utils";

export default function TaskItem({ task, onEdit, onDelete, onToggle }) {
  const due = task.dueDate ? new Date(task.dueDate).toLocaleDateString() : null;

  const truncatedDesc = task.description
    ? `${task.description.slice(0, 60)}${
        task.description.length > 60 ? "…" : ""
      }`
    : "No description";

  return (
    <Card
      variant="outlined"
      sx={{
        mb: 2,
        borderRadius: 2,
        backgroundColor: task.completed ? "#f5f5f5" : "white",
        opacity: task.completed ? 0.75 : 1,
        transition: "0.2s",
      }}
    >
      <CardContent>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          spacing={2}
        >
          {/* Left side: checkbox + text */}
          <Stack direction="row" spacing={2} alignItems="flex-start">
            <Checkbox checked={task.completed} onChange={onToggle} />

            <Box>
              <Typography
                variant="subtitle1"
                sx={{
                  textDecoration: task.completed ? "line-through" : "none",
                  fontWeight: 600,
                }}
              >
                {task.title}
              </Typography>

              <Typography variant="body2" color="text.secondary">
                Due: {task.dueDate ? formatLocalDate(task.dueDate) : "—"}
              </Typography>
            </Box>
          </Stack>

          {/* Right side: action buttons */}
          <Stack direction="row" spacing={1}>
            <Tooltip title="Edit">
              <IconButton size="small" onClick={onEdit}>
                <EditIcon />
              </IconButton>
            </Tooltip>

            <Tooltip title="Delete">
              <IconButton size="small" color="error" onClick={onDelete}>
                <DeleteIcon />
              </IconButton>
            </Tooltip>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}
