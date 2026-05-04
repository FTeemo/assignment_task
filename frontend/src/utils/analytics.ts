/**
 * Lightweight analytics utility.
 * In production this would integrate with GA4, Mixpanel, Segment, etc.
 */

type AnalyticsEvent = "page_view" | "add_to_cart" | "variant_change" | "quantity_change";

interface AnalyticsPayload {
  event: AnalyticsEvent;
  productId?: string;
  skuId?: string;
  variantKey?: string;
  quantity?: number;
  price?: number;
  timestamp: string;
}

const eventQueue: AnalyticsPayload[] = [];

function push(payload: AnalyticsPayload): void {
  eventQueue.push(payload);
  // In production, batch-send or flush to analytics provider
  if (typeof window !== "undefined") {
    console.log("[Analytics]", payload.event, payload);
  }
}

export function trackPageView(productId: string): void {
  push({ event: "page_view", productId, timestamp: new Date().toISOString() });
}

export function trackAddToCart(
  productId: string,
  skuId: string,
  quantity: number,
  price: number
): void {
  push({
    event: "add_to_cart",
    productId,
    skuId,
    quantity,
    price,
    timestamp: new Date().toISOString(),
  });
}

export function trackVariantChange(
  productId: string,
  variantKey: string
): void {
  push({
    event: "variant_change",
    productId,
    variantKey,
    timestamp: new Date().toISOString(),
  });
}

export function trackQuantityChange(quantity: number): void {
  push({ event: "quantity_change", quantity, timestamp: new Date().toISOString() });
}

/** Expose for testing */
export function getEventQueue(): readonly AnalyticsPayload[] {
  return [...eventQueue];
}

export function clearEventQueue(): void {
  eventQueue.length = 0;
}
