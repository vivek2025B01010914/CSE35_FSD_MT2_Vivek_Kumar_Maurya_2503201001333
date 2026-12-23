# ShopExpress — React + Express Shopping Cart

A responsive full-stack shopping cart application built with a **React (Vite)** frontend and an **Express.js** backend. Product data is sourced from `https://dummyjson.com/products` via the Express backend — the React client communicates **only** with Express (`http://localhost:5000`).

## Prerequisites
- Node.js v18 or higher (for native `fetch` support in Express)

## Project Structure
```text
shopping-cart-app/
├── server/
│   ├── package.json
│   └── server.js
└── client/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── api/
        │   └── api.js
        ├── components/
        │   ├── CartDrawer.jsx
        │   ├── Navbar.jsx
        │   ├── ProductCard.jsx
        │   ├── ProductList.jsx
        │   └── ProductModal.jsx
        ├── App.css
        ├── App.jsx
        ├── index.css
        └── main.jsx
```

## How to Run

### 1. Start the Express Backend
```bash
cd server
npm install
npm start
```
Backend runs at `http://localhost:5000`.

### 2. Start the React Frontend (in a second terminal)
```bash
cd client
npm install
npm run dev
```
Frontend runs at `http://localhost:5173`.

## Backend API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/products` | Get all products |
| `GET` | `/products/:id` | Get product by ID |
| `GET` | `/products/search?q=phone` | Search products |
| `POST` | `/cart` | Add item to cart (`{ "productId": 1, "quantity": 1 }`) |
| `GET` | `/cart` | Show cart items |
| `PUT` | `/cart/:id` | Update item quantity (`{ "quantity": 2 }`) |
| `DELETE` | `/cart/:id` | Delete a single item from cart |
| `DELETE` | `/cart/` | Clear entire cart |
| `GET` | `/cart/summary` | Get cart totals, discount, and item counts |
