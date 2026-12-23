export default function Navbar({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  cartCount,
  onOpenCart,
}) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <h1 className="brand">ShopExpress</h1>

        <form className="search-form" onSubmit={onSearchSubmit}>
          <input
            type="text"
            className="search-input"
            placeholder="Search products (e.g., mascara, phone, sofa)..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search products"
          />
          {searchQuery && (
            <button
              type="button"
              className="clear-search-btn"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
          <button type="submit" className="search-btn">
            Search
          </button>
        </form>

        <button className="cart-trigger" onClick={onOpenCart}>
          <span>Cart</span>
          <span className="cart-badge">{cartCount}</span>
        </button>
      </div>
    </header>
  );
}
