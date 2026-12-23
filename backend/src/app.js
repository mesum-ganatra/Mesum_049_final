// Sets up Express: CORS, JSON body, routes and error handling
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { rateLimit } = require('express-rate-limit');
const taskRoutes = require('./routes/taskRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

// Only these frontend addresses may call the API (comma separated in .env)
const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim().replace(/\/$/, '')); // no trailing slash

// The host (Vercel) sits in front of the app, so read the visitor's real IP from it
app.set('trust proxy', 1);

app.use(helmet()); // adds security headers
app.use(cors({ origin: allowedOrigins }));

// Slow down spam: at most 300 requests per visitor in 15 minutes
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 300,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { message: 'Too many requests. Try again later.' },
  }),
);

app.use(express.json({ limit: '10kb' })); // reads JSON bodies, refuses very large ones

// Quick check that the server is running
app.get('/', (req, res) => res.json({ message: 'Task Tracker API is running' }));

app.use('/api/tasks', taskRoutes);

// These two must stay last
app.use(notFound);
app.use(errorHandler);

module.exports = app;
