// server.js
const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// In-memory products array (at least 5 products, 3 categories, mixed inStock)
const products = [
  { id: 1, name: "Laptop",     category: "Electronics", price: 45000, inStock: true },
  { id: 2, name: "Smartphone", category: "Electronics", price: 25000, inStock: true },
  { id: 3, name: "Headphones", category: "Accessories", price: 1500,  inStock: false },
  { id: 4, name: "Coffee Table",category: "Furniture",   price: 8000,  inStock: true },
  { id: 5, name: "Monitor",    category: "Electronics", price: 12000, inStock: false },
  { id: 6, name: "Lamp",       category: "Home Decor",  price: 1200,  inStock: true }
];

// Serve static files from public folder (index.html will be here)
app.use(express.static(path.join(__dirname, 'public')));

// GET /products -> return all products
app.get('/products', (req, res) => {
  res.json(products);
});

// GET /products/categories -> return unique categories as { categories: [...] }
app.get('/products/categories', (req, res) => {
  const categories = [...new Set(products.map(p => p.category))];
  res.json({ categories });
});

// GET /products/instock -> return only products with inStock === true
app.get('/products/instock', (req, res) => {
  const instock = products.filter(p => p.inStock);
  res.json(instock);
});

// start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
