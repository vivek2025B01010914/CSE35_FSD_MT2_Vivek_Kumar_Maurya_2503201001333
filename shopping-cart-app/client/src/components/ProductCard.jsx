export default function ProductCard({
  product,
  onAddToCart,
  onViewDetails,
  isAdding,
}) {
  const price = product.price ?? 0;
  const discount = product.discountPercentage ?? 0;
  const rating = product.rating ?? 0;
  const discountedPrice = (price * (1 - discount / 100)).toFixed(2);

  return (
    <article className="product-card">
      <div
        className="product-image-wrap"
        onClick={() => onViewDetails(product.id)}
      >
        <img
          src={product.thumbnail}
          alt={product.title}
          className="product-image"
          loading="lazy"
        />
        {discount > 0 && (
          <span className="discount-badge">-{Math.round(discount)}%</span>
        )}
      </div>

      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h2
          className="product-title"
          onClick={() => onViewDetails(product.id)}
        >
          {product.title}
        </h2>

        <div className="product-meta">
          <span className="rating">★ {rating.toFixed(1)}</span>
          <span
            className={`stock-tag ${
              product.availabilityStatus === "Low Stock" ? "low" : ""
            }`}
          >
            {product.availabilityStatus || "In Stock"}
          </span>
        </div>

        <div className="price-row">
          <span className="price-current">${discountedPrice}</span>
          {discount > 0 && (
            <span className="price-original">${price.toFixed(2)}</span>
          )}
        </div>

        <div className="card-actions">
          <button
            className="btn-secondary"
            onClick={() => onViewDetails(product.id)}
          >
            Details
          </button>
          <button
            className="btn-primary"
            onClick={() => onAddToCart(product.id)}
            disabled={isAdding}
          >
            {isAdding ? "Adding..." : "Add to Cart"}
          </button>
        </div>
      </div>
    </article>
  );
}
