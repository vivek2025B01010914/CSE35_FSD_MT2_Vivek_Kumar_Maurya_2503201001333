const API_BASE = "http://localhost:5000";

async function handleResponse(res) {
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "API request failed");
  }
  return data;
}

// Products
export async function fetchProducts() {
  const res = await fetch(`${API_BASE}/products`);
  return handleResponse(res);
}

export async function fetchProductById(id) {
  const res = await fetch(`${API_BASE}/products/${id}`);
  return handleResponse(res);
}

export async function searchProducts(query) {
  const res = await fetch(
    `${API_BASE}/products/search?q=${encodeURIComponent(query)}`
  );
  return handleResponse(res);
}

// Cart
export async function fetchCart() {
  const res = await fetch(`${API_BASE}/cart`);
  return handleResponse(res);
}

export async function fetchCartSummary() {
  const res = await fetch(`${API_BASE}/cart/summary`);
  return handleResponse(res);
}

export async function addToCart(productId, quantity = 1) {
  const res = await fetch(`${API_BASE}/cart`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ productId, quantity }),
  });
  return handleResponse(res);
}

export async function updateCartItem(productId, quantity) {
  const res = await fetch(`${API_BASE}/cart/${productId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ quantity }),
  });
  return handleResponse(res);
}

export async function deleteCartItem(productId) {
  const res = await fetch(`${API_BASE}/cart/${productId}`, {
    method: "DELETE",
  });
  return handleResponse(res);
}

export async function clearCart() {
  const res = await fetch(`${API_BASE}/cart/`, {
    method: "DELETE",
  });
  return handleResponse(res);
}
