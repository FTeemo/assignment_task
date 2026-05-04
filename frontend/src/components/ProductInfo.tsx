import React from "react";
import { Product, SKU } from "../types/product";

interface Props {
  product: Product;
  currentSku: SKU | null;
}

const ProductInfo: React.FC<Props> = React.memo(({ product, currentSku }) => {
  const price = currentSku ? currentSku.price : product.skus[0]?.price ?? 0;

  return (
    <div className="product-info">
      <h1 className="product-name">{product.name}</h1>
      <p className="product-price">${price.toLocaleString()}</p>
      <div className="product-description">
        <p>{product.description}</p>
      </div>
    </div>
  );
});

ProductInfo.displayName = "ProductInfo";

export default ProductInfo;
