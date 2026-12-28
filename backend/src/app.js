const express = require('express');

const cors = require('cors');
const categoryRoutes = require('./routes/category.routes');
const foodRoutes = require('./routes/food.routes');
const tableRoutes = require('./routes/table.routes');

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

// Existing health API
app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Server is running'
    });
});

// Category API Routes
app.use('/api/categories', categoryRoutes);
// Food API Routes
app.use('/api/foods', foodRoutes);
app.use('/api/tables', tableRoutes);

// Existing 404 and error handlers below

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