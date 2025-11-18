import React from "react";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import TaskList from "./components/TaskList";

export default function App() {
  return (
    <div>
      <AppBar position="static" elevation={1}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Box
            component="img"
            src="/james-holiday.png"
            alt="Company Logo"
            sx={{ height: 60, ml: 4 }}
          />
          <Box sx={{ flexGrow: 1, textAlign: "center" }}>
            <Typography variant="h6">
              Personal Task Management System
            </Typography>
            <Typography variant="caption" sx={{ display: "block" }}>
              Create, edit, delete tasks — responsive UI
            </Typography>
          </Box>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ mt: 4, mb: 6 }}>
        <Paper elevation={3} sx={{ p: { xs: 2, md: 4 } }}>
          <TaskList />
        </Paper>

        <Box
          component="footer"
          sx={{ mt: 3, textAlign: "center", color: "text.secondary" }}
        >
          <Typography variant="body2">
            Made by James Holiday Incorporated • {new Date().getFullYear()}
          </Typography>
        </Box>
      </Container>
    </div>
  );
}
