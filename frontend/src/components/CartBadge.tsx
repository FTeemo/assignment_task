import React from "react";

interface Props {
  count: number;
}

const CartBadge: React.FC<Props> = React.memo(({ count }) => {
  if (count === 0) {
    return (
      <div className="cart-badge empty" aria-label="Cart is empty">
        🛒 Cart
      </div>
    );
  }

  return (
    <div className="cart-badge" aria-label={`Cart: ${count} items`}>
      🛒 Cart <span className="cart-count">{count}</span>
    </div>
  );
});

CartBadge.displayName = "CartBadge";

export default CartBadge;
