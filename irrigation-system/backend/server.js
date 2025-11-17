const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const connectDB = require('./config/db');
const irrigationLogsRouter = require('./routes/irrigationLogs');
const recommendationsRouter = require('./routes/recommendations');
const fieldsRouter = require('./routes/fields');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Connect to MongoDB
connectDB();

// Routes
app.use('/api/irrigation-logs', irrigationLogsRouter);
app.use('/api/recommendations', recommendationsRouter);
app.use('/api/fields', fieldsRouter);

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'Irrigation Management System API' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app;
