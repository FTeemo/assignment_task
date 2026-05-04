import React from "react";

interface Props {
  quantity: number;
  maxStock: number;
  disabled: boolean;
  onChange: (q: number) => void;
}

const QuantityControl: React.FC<Props> = React.memo(
  ({ quantity, maxStock, disabled, onChange }) => {
    const isMaxStockZero = maxStock === 0;

    return (
      <div className="quantity-control">
        <label className="quantity-label">Quantity</label>
        <div className="quantity-row">
          <button
            className="qty-btn"
            disabled={disabled || isMaxStockZero || quantity <= 1}
            onClick={() => onChange(Math.max(1, quantity - 1))}
            aria-label="Decrease quantity"
            type="button"
          >
            −
          </button>
          <span className="qty-value" aria-live="polite">
            {quantity}
          </span>
          <button
            className="qty-btn"
            disabled={disabled || isMaxStockZero || quantity >= maxStock}
            onClick={() => onChange(Math.min(maxStock, quantity + 1))}
            aria-label="Increase quantity"
            type="button"
          >
            +
          </button>
        </div>
        {maxStock > 0 && (
          <span className="stock-info">{maxStock} in stock</span>
        )}
      </div>
    );
  }
);

QuantityControl.displayName = "QuantityControl";

export default QuantityControl;
