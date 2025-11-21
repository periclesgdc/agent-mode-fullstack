const express = require('express');
const productsRoutes = require('./routes/products');

const app = express();

// Middleware for JSON parsing
app.use(express.json());

// Routes
app.use('/api/products', productsRoutes);

module.exports = app;