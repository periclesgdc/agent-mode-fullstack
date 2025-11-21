const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

// Endpoint to list products
router.get('/', (req, res) => {
  const filePath = path.join(__dirname, '../../mock/products.json');
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to load products' });
    }
    try {
      const products = JSON.parse(data);
      res.json(products);
    } catch (parseError) {
      res.status(500).json({ error: 'Invalid product data format' });
    }
  });
});

module.exports = router;