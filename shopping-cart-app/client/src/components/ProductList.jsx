import ProductCard from "./ProductCard";

export default function ProductList({
  products,
  loading,
  error,
  onAddToCart,
  onViewDetails,
  addingId,
}) {
  if (loading) {
    return <p className="status-message">Loading products...</p>;
  }

  if (error) {
    return <p className="status-message error">Error: {error}</p>;
  }

  if (!products.length) {
    return (
      <p className="status-message">No products matched your search query.</p>
    );
  }

  return (
    <section className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
          onViewDetails={onViewDetails}
          isAdding={addingId === product.id}
        />
      ))}
    </section>
  );
}
