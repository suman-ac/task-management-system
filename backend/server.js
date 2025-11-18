require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const connectDB = require('./config/db');
const tasksRouter = require('./routes/tasks');

const app = express();
const PORT = process.env.PORT || 5000;

connectDB(process.env.MONGO_URI || 'mongodb://localhost:27017/taskmanager');

app.use(morgan('dev'));
app.use(cors());
app.use(express.json()); // body parser

app.get('/', (req, res) => res.send('Task Manager API running'));
app.use('/api/tasks', tasksRouter);

// generic error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error', err);
  res.status(500).json({ message: 'Internal server error' });
});

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
