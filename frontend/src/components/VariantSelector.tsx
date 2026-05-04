import React from "react";
import { VariantDimension } from "../types/product";

interface Props {
  dimension: VariantDimension;
  selectedValue: string | undefined;
  disabled: boolean;
  onChange: (dimension: string, value: string) => void;
}

const VariantSelector: React.FC<Props> = React.memo(
  ({ dimension, selectedValue, disabled, onChange }) => {
    return (
      <div className="variant-group">
        <label className="variant-label">{dimension.name}</label>
        <div className="variant-options">
          {dimension.options.map((opt) => {
            const isSelected = selectedValue === opt.value;
            return (
              <button
                key={opt.value}
                className={`variant-btn${isSelected ? " selected" : ""}`}
                disabled={disabled}
                onClick={() => onChange(dimension.name, opt.value)}
                aria-pressed={isSelected}
                type="button"
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>
    );
  }
);

VariantSelector.displayName = "VariantSelector";

export default VariantSelector;
