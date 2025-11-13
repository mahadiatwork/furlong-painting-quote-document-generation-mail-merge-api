const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const mailMergeRoutes = require('./routes/mailMerge.routes');
const healthRoutes = require('./routes/health.routes');
const testRoutes = require('./routes/test.routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'Mail Merge API',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      testConnections: '/api/test/connections',
      templates: 'GET /api/mail-merge/templates',
      contacts: 'GET /api/mail-merge/contacts',
      generate: 'POST /api/mail-merge/generate',
      process: 'POST /api/mail-merge/process'
    }
  });
});

// Routes
app.use('/api/health', healthRoutes);
app.use('/api/test', testRoutes);
app.use('/api/mail-merge', mailMergeRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Not Found',
    message: `Route ${req.method} ${req.path} not found` 
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;

