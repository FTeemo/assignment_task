import React, { useState } from "react";

interface Props {
  disabled: boolean;
  outOfStock: boolean;
  loading: boolean;
  onAddToCart: () => Promise<void>;
}

const AddToCart: React.FC<Props> = React.memo(
  ({ disabled, outOfStock, loading, onAddToCart }) => {
    const [adding, setAdding] = useState(false);

    const handleClick = async () => {
      if (adding || disabled) return;
      setAdding(true);
      try {
        await onAddToCart();
      } finally {
        setAdding(false);
      }
    };

    if (outOfStock) {
      return (
        <button className="add-to-cart-btn out-of-stock" disabled type="button">
          Out of Stock
        </button>
      );
    }

    return (
      <button
        className="add-to-cart-btn"
        disabled={disabled || loading || adding}
        onClick={handleClick}
        type="button"
      >
        {adding ? "Adding..." : "Add to Cart"}
      </button>
    );
  }
);

AddToCart.displayName = "AddToCart";

export default AddToCart;
