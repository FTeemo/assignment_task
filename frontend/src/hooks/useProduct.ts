import { useState, useEffect, useCallback, useMemo } from "react";
import { Product, SKU } from "../types/product";
import { fetchProductDetail, addToCart } from "../api/mockApi";
import {
  trackPageView,
  trackVariantChange,
  trackAddToCart,
} from "../utils/analytics";

export type FetchState = "idle" | "loading" | "success" | "error";

interface UseProductReturn {
  state: FetchState;
  product: Product | null;
  error: string | null;
  /** Currently selected variant values, keyed by dimension name */
  selectedVariants: Record<string, string>;
  /** The matching SKU for current selections (null if incomplete) */
  currentSku: SKU | null;
  quantity: number;
  cartCount: number;
  /** Notification message shown after add-to-cart */
  notification: string | null;
  setNotification: (msg: string | null) => void;
  selectVariant: (dimension: string, value: string) => void;
  setQuantity: (q: number) => void;
  handleAddToCart: () => Promise<void>;
}

export function useProduct(productId: string): UseProductReturn {
  const [state, setState] = useState<FetchState>("idle");
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [selectedVariants, setSelectedVariants] = useState<
    Record<string, string>
  >({});
  const [quantity, setQuantity] = useState(1);
  const [cartCount, setCartCount] = useState(0);
  const [notification, setNotification] = useState<string | null>(null);

  // Fetch product on mount
  useEffect(() => {
    let cancelled = false;
    setState("loading");
    fetchProductDetail()
      .then((res) => {
        if (cancelled) return;
        if (res.error || !res.data) {
          setError(res.error || "Unknown error");
          setState("error");
        } else {
          setProduct(res.data);
          setState("success");
          trackPageView(res.data.id);
        }
      })
      .catch((err: Error) => {
        if (cancelled) return;
        setError(err.message);
        setState("error");
      });
    return () => {
      cancelled = true;
    };
  }, [productId]);

  // Derive current SKU from selected variants
  const currentSku: SKU | null = useMemo(() => {
    if (!product) return null;
    // Need all dimensions selected
    const dimensionNames = product.variants.map((v) => v.name);
    for (const dim of dimensionNames) {
      if (!selectedVariants[dim]) return null;
    }
    const variantKey = dimensionNames
      .map((dim) => selectedVariants[dim])
      .join(":");
    return product.skus.find((s) => s.variantKey === variantKey) || null;
  }, [product, selectedVariants]);

  // Clamp quantity when SKU changes
  useEffect(() => {
    if (currentSku && quantity > currentSku.stock) {
      setQuantity(Math.max(1, currentSku.stock));
    }
  }, [currentSku, quantity]);

  const selectVariant = useCallback(
    (dimension: string, value: string) => {
      setSelectedVariants((prev) => {
        const next = { ...prev, [dimension]: value };
        // Track after state update (fire-and-forget)
        if (product) {
          const dims = product.variants.map((v) => v.name);
          const key = dims.map((d) => next[d] || "?").join(":");
          trackVariantChange(product.id, key);
        }
        return next;
      });
    },
    [product]
  );

  const handleAddToCart = useCallback(async () => {
    if (!product || !currentSku) return;

    const res = await addToCart(currentSku.id, quantity);
    if (res.success) {
      setCartCount((c) => c + quantity);
      trackAddToCart(product.id, currentSku.id, quantity, currentSku.price);
      setNotification(
        `Added ${quantity} × ${product.name} (${currentSku.variantKey}) to cart!`
      );
    } else {
      setNotification(res.error || "Failed to add to cart.");
    }
  }, [product, currentSku, quantity]);

  return {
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
  };
}
