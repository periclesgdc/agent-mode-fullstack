const express = require('express');
const productsRoutes = require('./routes/products');
const healthRoutes = require('./routes/health');

const app = express();

// Middleware for JSON parsing
app.use(express.json());

// Routes
app.use('/api/products', productsRoutes);
app.use('/api/health', healthRoutes);

module.exports = app;