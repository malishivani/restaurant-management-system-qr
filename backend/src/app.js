const express = require('express');

const cors = require('cors');

// Create Express application

const app = express();

// Configure CORS

app.use(
  cors({
    origin: process.env.FRONTEND_URL ||
      'http://localhost:4200',

    methods: [
      'GET',
      'POST',
      'PUT',
      'PATCH',
      'DELETE'
    ],

    allowedHeaders: [
      'Content-Type',
      'Authorization'
    ]
  })
);

// Parse JSON request body

app.use(express.json());

// Parse URL encoded data

app.use(
  express.urlencoded({
    extended: true
  })
);

// Default route

app.get('/', (req, res) => {

  res.status(200).json({

    success: true,

    message: 'Restaurant API is running successfully'

  });

});

// Health check API

app.get('/api/health', (req, res) => {

  res.status(200).json({

    success: true,

    message: 'Backend server is healthy',

    timestamp: new Date().toISOString()

  });

});

// API route not found

app.use((req, res) => {

  res.status(404).json({

    success: false,

    message: 'API route not found'

  });

});

// Global error handling middleware

app.use((err, req, res, next) => {

  console.error(err.message);

  res.status(err.status || 500).json({

    success: false,

    message: 'Unable to process request'

  });

});

// Export application

module.exports = app;