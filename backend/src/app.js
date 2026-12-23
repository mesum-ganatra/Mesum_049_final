// Sets up Express: CORS, JSON body, routes and error handling
const express = require('express');
const cors = require('cors');
const taskRoutes = require('./routes/taskRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

// Only these frontend addresses may call the API (comma separated in .env)
const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim().replace(/\/$/, '')); // no trailing slash

app.use(cors({ origin: allowedOrigins }));
app.use(express.json()); // reads JSON request bodies

// Quick check that the server is running
app.get('/', (req, res) => res.json({ message: 'Task Tracker API is running' }));

app.use('/api/tasks', taskRoutes);

// These two must stay last
app.use(notFound);
app.use(errorHandler);

module.exports = app;
