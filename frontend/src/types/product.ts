/** Core product types for the e-commerce PDP */

export interface VariantOption {
  label: string;
  value: string;
}

export interface VariantDimension {
  name: string;
  options: VariantOption[];
}

export interface SKU {
  id: string;
  /** E.g. "color:storage" → "black:128" */
  variantKey: string;
  price: number;
  stock: number;
  image?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  /** Default image for the product listing */
  defaultImage: string;
  variants: VariantDimension[];
  skus: SKU[];
}

export interface CartItem {
  skuId: string;
  quantity: number;
}

/** Shape of the mock API responses */
export interface ProductDetailResponse {
  data: Product | null;
  error?: string;
}

export interface AddToCartResponse {
  success: boolean;
  error?: string;
}
