const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;
const DUMMY_API = "https://dummyjson.com/products";

app.use(cors());
app.use(express.json());

// In-memory cart storage
let cart = [];

// Helper: Calculate cart summary
function calculateCartSummary() {
  let totalQuantity = 0;
  let subtotal = 0;
  let totalDiscount = 0;

  for (const item of cart) {
    const itemSubtotal = item.price * item.quantity;
    const itemDiscount = itemSubtotal * ((item.discountPercentage || 0) / 100);

    totalQuantity += item.quantity;
    subtotal += itemSubtotal;
    totalDiscount += itemDiscount;
  }

  const finalTotal = subtotal - totalDiscount;

  return {
    totalUniqueItems: cart.length,
    totalQuantity,
    subtotal: Number(subtotal.toFixed(2)),
    totalDiscount: Number(totalDiscount.toFixed(2)),
    finalTotal: Number(finalTotal.toFixed(2)),
  };
}

// ==========================================
// PRODUCT ROUTES (Proxy to DummyJSON)
// ==========================================

// 1. GET /products - Get all products
app.get("/products", async (req, res) => {
  try {
    const response = await fetch(`${DUMMY_API}?limit=30`);
    if (!response.ok) {
      throw new Error("Failed to fetch products from source");
    }
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2. GET /products/search?q=phone - Search products
// Must be registered BEFORE /products/:id
app.get("/products/search", async (req, res) => {
  try {
    const query = (req.query.q || "").trim();
    const url = query
      ? `${DUMMY_API}/search?q=${encodeURIComponent(query)}`
      : `${DUMMY_API}?limit=30`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Failed to search products");
    }
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 3. GET /products/:id - Get product by ID
app.get("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const response = await fetch(`${DUMMY_API}/${encodeURIComponent(id)}`);

    if (response.status === 404) {
      return res.status(404).json({ error: "Product not found" });
    }
    if (!response.ok) {
      throw new Error("Failed to fetch product details");
    }

    const product = await response.json();
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==========================================
// CART ROUTES
// ==========================================

// 4. GET /cart/summary - Get cart summary
app.get("/cart/summary", (req, res) => {
  res.json(calculateCartSummary());
});

// 5. GET /cart - Show cart
app.get("/cart", (req, res) => {
  res.json({ items: cart });
});

// 6. POST /cart - Add item to cart
app.post("/cart", async (req, res) => {
  try {
    const productId = Number(req.body.productId ?? req.body.id);
    const quantity = Number(req.body.quantity) || 1;

    if (!productId || quantity < 1) {
      return res
        .status(400)
        .json({ error: "Valid productId and positive quantity are required" });
    }

    // Check if product is already in cart
    const existingItem = cart.find((item) => item.id === productId);
    if (existingItem) {
      existingItem.quantity += quantity;
      return res.status(200).json({
        message: "Cart item quantity updated",
        item: existingItem,
        items: cart,
      });
    }

    // Fetch authoritative product details from DummyJSON
    const response = await fetch(`${DUMMY_API}/${productId}`);
    if (!response.ok) {
      return res.status(404).json({ error: "Product not found" });
    }
    const product = await response.json();

    const newItem = {
      id: product.id,
      title: product.title,
      price: product.price,
      discountPercentage: product.discountPercentage || 0,
      thumbnail: product.thumbnail,
      stock: product.stock,
      quantity,
    };

    cart.push(newItem);
    res.status(201).json({
      message: "Item added to cart",
      item: newItem,
      items: cart,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 7. PUT /cart/:id - Update item quantity
app.put("/cart/:id", (req, res) => {
  const productId = Number(req.params.id);
  const { quantity } = req.body;

  const itemIndex = cart.findIndex((item) => item.id === productId);
  if (itemIndex === -1) {
    return res.status(404).json({ error: "Item not found in cart" });
  }

  if (typeof quantity !== "number" || Number.isNaN(quantity)) {
    return res.status(400).json({ error: "Quantity must be a valid number" });
  }

  // Remove item if quantity drops to 0 or below
  if (quantity <= 0) {
    cart.splice(itemIndex, 1);
    return res.json({ message: "Item removed from cart", items: cart });
  }

  cart[itemIndex].quantity = quantity;
  res.json({
    message: "Quantity updated",
    item: cart[itemIndex],
    items: cart,
  });
});

// 8. DELETE /cart/:id - Delete a single item
app.delete("/cart/:id", (req, res) => {
  const productId = Number(req.params.id);
  const initialLength = cart.length;

  cart = cart.filter((item) => item.id !== productId);

  if (cart.length === initialLength) {
    return res.status(404).json({ error: "Item not found in cart" });
  }

  res.json({ message: "Item deleted from cart", items: cart });
});

// 9. DELETE /cart/ - Delete entire cart (matches both /cart and /cart/)
app.delete("/cart", (req, res) => {
  cart = [];
  res.json({ message: "Cart cleared", items: cart });
});

app.listen(PORT, () => {
  console.log(`Express backend running at http://localhost:${PORT}`);
});
