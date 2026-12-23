export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  summary,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) {
  if (!isOpen) return null;

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h2>Shopping Cart ({summary.totalQuantity})</h2>
          <button className="close-btn" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <div className="drawer-items">
          {cartItems.length === 0 ? (
            <p className="empty-cart">Your cart is currently empty.</p>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="cart-item-img"
                />
                <div className="cart-item-info">
                  <h4>{item.title}</h4>
                  <p className="cart-item-price">
                    ${(item.price ?? 0).toFixed(2)} each
                  </p>

                  <div className="qty-controls">
                    <button
                      onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                    <button
                      className="remove-item-btn"
                      onClick={() => onRemoveItem(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="drawer-summary">
            <div className="summary-row">
              <span>Unique Items</span>
              <span>{summary.totalUniqueItems}</span>
            </div>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${summary.subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row discount">
              <span>Discount</span>
              <span>−${summary.totalDiscount.toFixed(2)}</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>${summary.finalTotal.toFixed(2)}</span>
            </div>

            <div className="drawer-actions">
              <button className="btn-danger" onClick={onClearCart}>
                Clear Cart
              </button>
              <button
                className="btn-primary"
                onClick={() => alert("Checkout order placed!")}
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
