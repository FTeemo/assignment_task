import React, { useEffect } from "react";
import { useProduct } from "./hooks/useProduct";
import ProductImage from "./components/ProductImage";
import ProductInfo from "./components/ProductInfo";
import VariantSelector from "./components/VariantSelector";
import QuantityControl from "./components/QuantityControl";
import AddToCart from "./components/AddToCart";
import CartBadge from "./components/CartBadge";
import "./App.css";

const PRODUCT_ID = "prod-001";

const App: React.FC = () => {
  const {
    state,
    product,
    error,
    selectedVariants,
    currentSku,
    quantity,
    cartCount,
    notification,
    setNotification,
    selectVariant,
    setQuantity,
    handleAddToCart,
  } = useProduct(PRODUCT_ID);

  // Auto-dismiss notification after 3 seconds
  useEffect(() => {
    if (!notification) return;
    const timer = setTimeout(() => setNotification(null), 3000);
    return () => clearTimeout(timer);
  }, [notification, setNotification]);

  // --- Loading state ---
  if (state === "loading" || state === "idle") {
    return (
      <div className="app">
        <header className="app-header">
          <CartBadge count={cartCount} />
        </header>
        <main className="pdp">
          <div className="loading-state">Loading product...</div>
        </main>
      </div>
    );
  }

  // --- Error state ---
  if (state === "error") {
    return (
      <div className="app">
        <header className="app-header">
          <CartBadge count={cartCount} />
        </header>
        <main className="pdp">
          <div className="error-state">
            <h2>Something went wrong</h2>
            <p>{error}</p>
            <button onClick={() => window.location.reload()} type="button">
              Try Again
            </button>
          </div>
        </main>
      </div>
    );
  }

  if (!product) return null;

  const imageSrc = currentSku?.image || product.defaultImage;
  const isOutOfStock = currentSku !== null && currentSku.stock === 0;
  const allVariantsSelected =
    product.variants.every((dim) => selectedVariants[dim.name]) &&
    currentSku !== null;

  return (
    <div className="app">
      <header className="app-header">
        <CartBadge count={cartCount} />
      </header>

      <main className="pdp">
        {/* Notification toast */}
        {notification && (
          <div className="notification" role="alert">
            {notification}
          </div>
        )}

        <div className="pdp-grid">
          <ProductImage src={imageSrc} alt={product.name} />
          <div className="pdp-details">
            <ProductInfo product={product} currentSku={currentSku} />

            {/* Variant selectors */}
            {product.variants.map((dim) => (
              <VariantSelector
                key={dim.name}
                dimension={dim}
                selectedValue={selectedVariants[dim.name]}
                disabled={state !== "success"}
                onChange={selectVariant}
              />
            ))}

            {/* Stock status */}
            {currentSku && (
              <div
                className={`stock-status ${isOutOfStock ? "oos" : "in-stock"}`}
              >
                {isOutOfStock ? "❌ Out of Stock" : `✅ In Stock`}
              </div>
            )}

            {/* Quantity */}
            <QuantityControl
              quantity={quantity}
              maxStock={currentSku?.stock ?? 0}
              disabled={!allVariantsSelected}
              onChange={setQuantity}
            />

            {/* Add to Cart */}
            <AddToCart
              disabled={!allVariantsSelected}
              outOfStock={isOutOfStock}
              loading={false}
              onAddToCart={handleAddToCart}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
