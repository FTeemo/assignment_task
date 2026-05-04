import { describe, it, expect, beforeEach, afterEach } from "vitest";
import {
  trackPageView,
  trackAddToCart,
  trackVariantChange,
  trackQuantityChange,
  getEventQueue,
  clearEventQueue,
} from "../utils/analytics";

describe("analytics", () => {
  beforeEach(() => {
    clearEventQueue();
  });

  it("trackPageView pushes a page_view event", () => {
    trackPageView("prod-001");
    const queue = getEventQueue();
    expect(queue).toHaveLength(1);
    expect(queue[0].event).toBe("page_view");
    expect(queue[0].productId).toBe("prod-001");
    expect(queue[0].timestamp).toBeTruthy();
  });

  it("trackAddToCart pushes an add_to_cart event with correct fields", () => {
    trackAddToCart("prod-001", "sku-black-128", 2, 999);
    const queue = getEventQueue();
    expect(queue).toHaveLength(1);
    expect(queue[0].event).toBe("add_to_cart");
    expect(queue[0].skuId).toBe("sku-black-128");
    expect(queue[0].quantity).toBe(2);
    expect(queue[0].price).toBe(999);
  });

  it("trackVariantChange pushes a variant_change event", () => {
    trackVariantChange("prod-001", "blue:256");
    const queue = getEventQueue();
    expect(queue).toHaveLength(1);
    expect(queue[0].event).toBe("variant_change");
    expect(queue[0].variantKey).toBe("blue:256");
  });

  it("trackQuantityChange pushes a quantity_change event", () => {
    trackQuantityChange(3);
    const queue = getEventQueue();
    expect(queue).toHaveLength(1);
    expect(queue[0].event).toBe("quantity_change");
    expect(queue[0].quantity).toBe(3);
  });

  it("getEventQueue returns a copy (immutable view)", () => {
    trackPageView("x");
    const first = getEventQueue();
    // Mutating first should not affect internal
    first.pop();
    expect(getEventQueue()).toHaveLength(1);
  });
});
