import { useEffect, useState, useCallback } from "react";
import {
  fetchProducts,
  fetchProductById,
  searchProducts,
  fetchCart,
  fetchCartSummary,
  addToCart,
  updateCartItem,
  deleteCartItem,
  clearCart,
} from "./api/api";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import ProductModal from "./components/ProductModal";
import CartDrawer from "./components/CartDrawer";
import "./App.css";

const EMPTY_SUMMARY = {
  totalUniqueItems: 0,
  totalQuantity: 0,
  subtotal: 0,
  totalDiscount: 0,
  finalTotal: 0,
};

export default function App() {
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [productsError, setProductsError] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loadingModal, setLoadingModal] = useState(false);

  const [cartItems, setCartItems] = useState([]);
  const [cartSummary, setCartSummary] = useState(EMPTY_SUMMARY);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [addingId, setAddingId] = useState(null);

  const refreshCart = useCallback(async () => {
    try {
      const [cartData, summaryData] = await Promise.all([
        fetchCart(),
        fetchCartSummary(),
      ]);
      setCartItems(cartData.items || []);
      setCartSummary(summaryData);
    } catch (err) {
      console.error("Failed to sync cart:", err.message);
    }
  }, []);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  
  useEffect(() => {
    const timer = setTimeout(async () => {
      setLoadingProducts(true);
      setProductsError("");
      try {
        const data = searchQuery.trim()
          ? await searchProducts(searchQuery.trim())
          : await fetchProducts();
        setProducts(data.products || []);
      } catch (err) {
        setProductsError(err.message);
      } finally {
        setLoadingProducts(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSearchSubmit = async (e) => {
    e.preventDefault();
    setLoadingProducts(true);
    setProductsError("");
    try {
      const data = searchQuery.trim()
        ? await searchProducts(searchQuery.trim())
        : await fetchProducts();
      setProducts(data.products || []);
    } catch (err) {
      setProductsError(err.message);
    } finally {
      setLoadingProducts(false);
    }
  };

  const handleViewDetails = async (id) => {
    setLoadingModal(true);
    setSelectedProduct(null);
    try {
      const data = await fetchProductById(id);
      setSelectedProduct(data);
    } catch (err) {
      alert(`Could not load product: ${err.message}`);
    } finally {
      setLoadingModal(false);
    }
  };

  const handleAddToCart = async (productId) => {
    setAddingId(productId);
    try {
      await addToCart(productId, 1);
      await refreshCart();
    } catch (err) {
      alert(err.message);
    } finally {
      setAddingId(null);
    }
  };

  const handleUpdateQty = async (productId, newQty) => {
    try {
      await updateCartItem(productId, newQty);
      await refreshCart();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleRemoveItem = async (productId) => {
    try {
      await deleteCartItem(productId);
      await refreshCart();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleClearCart = async () => {
    try {
      await clearCart();
      await refreshCart();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="app">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
        cartCount={cartSummary.totalQuantity}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="main-container">
        <ProductList
          products={products}
          loading={loadingProducts}
          error={productsError}
          onAddToCart={handleAddToCart}
          onViewDetails={handleViewDetails}
          addingId={addingId}
        />
      </main>

      <ProductModal
        product={selectedProduct}
        loading={loadingModal}
        onClose={() => {
          setSelectedProduct(null);
          setLoadingModal(false);
        }}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        summary={cartSummary}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
