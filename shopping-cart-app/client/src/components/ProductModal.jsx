export default function ProductModal({
  product,
  loading,
  onClose,
  onAddToCart,
}) {
  if (!product && !loading) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose} aria-label="Close">
          ✕
        </button>

        {loading ? (
          <p className="status-message">Loading product details...</p>
        ) : (
          <div className="modal-body">
            <div className="modal-image-box">
              <img
                src={product.images?.[0] || product.thumbnail}
                alt={product.title}
              />
            </div>

            <div className="modal-details">
              <span className="product-category">
                {product.category} {product.brand ? `• ${product.brand}` : ""}
              </span>
              <h2>{product.title}</h2>
              <p className="modal-description">{product.description}</p>

              <div className="modal-price">
                <strong>${(product.price ?? 0).toFixed(2)}</strong>
                {product.discountPercentage > 0 && (
                  <span className="discount-inline">
                    ({product.discountPercentage}% off)
                  </span>
                )}
              </div>

              <ul className="specs-list">
                <li>
                  <strong>Rating:</strong> ★ {product.rating} / 5
                </li>
                <li>
                  <strong>Stock:</strong> {product.stock} units
                </li>
                <li>
                  <strong>Shipping:</strong> {product.shippingInformation}
                </li>
                <li>
                  <strong>Warranty:</strong> {product.warrantyInformation}
                </li>
                <li>
                  <strong>Returns:</strong> {product.returnPolicy}
                </li>
              </ul>

              <button
                className="btn-primary full-width"
                onClick={() => {
                  onAddToCart(product.id);
                  onClose();
                }}
              >
                Add to Cart
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
