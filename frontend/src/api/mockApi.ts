import { Product, ProductDetailResponse, AddToCartResponse } from "../types/product";
import productData from "../data/product.json";

/**
 * Mock API layer — simulates network latency and occasional failures.
 * In production this would be replaced with real fetch calls.
 */

const SIMULATED_DELAY_MS = 600;
const FAILURE_RATE = 0; // Set to e.g. 0.1 for testing error states

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function maybeFail(): void {
  if (Math.random() < FAILURE_RATE) {
    throw new Error("Network error: failed to fetch product data.");
  }
}

export async function fetchProductDetail(): Promise<ProductDetailResponse> {
  await delay(SIMULATED_DELAY_MS);
  maybeFail();
  return { data: productData as Product };
}

export async function addToCart(
  skuId: string,
  quantity: number
): Promise<AddToCartResponse> {
  await delay(300);
  maybeFail();

  if (!skuId || quantity < 1) {
    return { success: false, error: "Invalid SKU or quantity." };
  }

  const sku = (productData as Product).skus.find((s) => s.id === skuId);
  if (!sku) {
    return { success: false, error: "SKU not found." };
  }
  if (sku.stock < quantity) {
    return { success: false, error: "Insufficient stock." };
  }

  return { success: true };
}
