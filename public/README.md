# Product Catalog API

## 1. Project Description
This project is a simple Product Display API built using Node.js and Express.js. It provides three GET API endpoints to display product information and includes a frontend HTML page that fetches and displays data from the API.

Technologies used:
- Node.js
- Express.js
- HTML
- CSS
- JavaScript (Fetch API)

## 2. Project Structure
```
product-catalog-api/
├─ public/
│  └─ index.html
├─ server.js
├─ package.json
├─ .gitignore
└─ README.md
```

## 3. API Documentation

### GET /products
**Method:** GET  
**Description:** Returns a list of all products.

**Sample Response:**
```
[
  {
    "id": 1,
    "name": "Laptop",
    "category": "Electronics",
    "price": 45000,
    "inStock": true
  },
  {
    "id": 2,
    "name": "Smartphone",
    "category": "Electronics",
    "price": 25000,
    "inStock": true
  }
]
```

### GET /products/categories
**Method:** GET  
**Description:** Returns only the unique categories of products.

**Sample Response:**
```
{
  "categories": ["Electronics", "Accessories", "Furniture", "Home Decor"]
}
```

### GET /products/instock
**Method:** GET  
**Description:** Returns products that are currently in stock.

**Sample Response:**
```
[
  {
    "id": 1,
    "name": "Laptop",
    "category": "Electronics",
    "price": 45000,
    "inStock": true
  }
]
```

## 4. Installation & Setup Instructions

### Step 1 – Clone the Repository
```
git clone https://github.com/<your-username>/<repo-name>.git
cd product-catalog-api
```

### Step 2 – Install Dependencies
```
npm install
```

### Step 3 – Start the Server
```
npm start
```

### Step 4 – Access API
```
http://localhost:3000/products
http://localhost:3000/products/categories
http://localhost:3000/products/instock
```

### Step 5 – Access Frontend
```
http://localhost:3000/
```

## 5. GitHub Repository Link
https://github.com/<your-username>/<repo-name>

## 6. Author Information
Mohammed Shahz Farook
Backend Web Development – Assignment 1