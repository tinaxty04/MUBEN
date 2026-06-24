import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";
import { isShopifyConfigured } from "../shopify/client";
import { addToCart, removeFromCart, getCart, getStoredCartId } from "../shopify/cart";
import { shopifyCartLineToCartItem } from "../shopify/transforms";
import type { ShopifyCart } from "../shopify/types";
import { useShopifyData } from "../shopify/provider";
import type { Product } from "../design-system/types";

// ── Cart item shape ───────────────────────────────────────────────────────────

export interface CartItem {
  productSlug: string;
  variantId?: string;  // populated when Shopify is live
  lineId?: string;     // Shopify cart line ID — needed for removal
  addedAt: number;
}

// ── Context interface ─────────────────────────────────────────────────────────

interface CartContextType {
  items: CartItem[];
  addItem: (slug: string) => Promise<void>;
  removeItem: (slug: string) => Promise<void>;
  clearCart: () => void;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  count: number;
  total: number;
  checkoutUrl: string | null; // Shopify checkout URL when live
  getProduct: (slug: string) => Product | undefined;
  loading: boolean;
}

const CartContext = createContext<CartContextType>({
  items: [],
  addItem: async () => {},
  removeItem: async () => {},
  clearCart: () => {},
  isOpen: false,
  openCart: () => {},
  closeCart: () => {},
  count: 0,
  total: 0,
  checkoutUrl: null,
  getProduct: () => undefined,
  loading: false,
});

// ── Provider ──────────────────────────────────────────────────────────────────

export function CartProvider({ children }: { children: ReactNode }) {
  const { products } = useShopifyData();
  const isLive = isShopifyConfigured();

  // Local cart items (used in both mock and live modes)
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const stored = localStorage.getItem("muben-cart-items");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [isOpen, setIsOpen] = useState(false);
  const [checkoutUrl, setCheckoutUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Persist local items
  useEffect(() => {
    localStorage.setItem("muben-cart-items", JSON.stringify(items));
  }, [items]);

  // On mount: if Shopify is configured and we have a stored cart, reload it
  useEffect(() => {
    if (!isLive) return;
    const cartId = getStoredCartId();
    if (!cartId) return;
    getCart(cartId)
      .then((cart) => {
        if (cart) syncFromShopifyCart(cart);
      })
      .catch(console.warn);
  }, [isLive]);

  function syncFromShopifyCart(cart: ShopifyCart) {
    const newItems = cart.lines.nodes.map(shopifyCartLineToCartItem);
    setItems(newItems);
    setCheckoutUrl(cart.checkoutUrl);
  }

  // ── Add item ────────────────────────────────────────────────────────────────

  const addItem = useCallback(
    async (slug: string) => {
      // Prevent duplicates (one-of-one pieces)
      if (items.some((i) => i.productSlug === slug)) {
        setIsOpen(true);
        return;
      }

      if (isLive) {
        const product = products[slug];
        const variantId = product
          ? (product as unknown as { variantId?: string }).variantId
          : undefined;

        if (!variantId) {
          console.warn(`[Muben] No variantId for product "${slug}". Check Shopify product setup.`);
          // Still add locally so the UI responds
          setItems((prev) => [...prev, { productSlug: slug, addedAt: Date.now() }]);
          setIsOpen(true);
          return;
        }

        setLoading(true);
        try {
          const cart = await addToCart(variantId, 1);
          syncFromShopifyCart(cart);
        } catch (err) {
          console.error("[Muben] addToCart failed:", err);
          // Optimistic fallback
          setItems((prev) => [...prev, { productSlug: slug, addedAt: Date.now() }]);
        } finally {
          setLoading(false);
        }
      } else {
        // Mock mode — local state only
        setItems((prev) => [...prev, { productSlug: slug, addedAt: Date.now() }]);
      }

      setIsOpen(true);
    },
    [isLive, items, products]
  );

  // ── Remove item ─────────────────────────────────────────────────────────────

  const removeItem = useCallback(
    async (slug: string) => {
      const item = items.find((i) => i.productSlug === slug);
      if (!item) return;

      if (isLive && item.lineId) {
        setLoading(true);
        try {
          const cart = await removeFromCart(item.lineId);
          if (cart) syncFromShopifyCart(cart);
          else setItems((prev) => prev.filter((i) => i.productSlug !== slug));
        } catch (err) {
          console.error("[Muben] removeFromCart failed:", err);
          setItems((prev) => prev.filter((i) => i.productSlug !== slug));
        } finally {
          setLoading(false);
        }
      } else {
        setItems((prev) => prev.filter((i) => i.productSlug !== slug));
      }
    },
    [isLive, items]
  );

  // ── Clear ───────────────────────────────────────────────────────────────────

  const clearCart = useCallback(() => {
    setItems([]);
    setCheckoutUrl(null);
    localStorage.removeItem("muben-cart-items");
  }, []);

  // ── Totals ──────────────────────────────────────────────────────────────────

  const total = items.reduce((sum, item) => {
    const p = products[item.productSlug];
    return sum + (p?.price ?? 0);
  }, 0);

  const getProduct = useCallback((slug: string) => products[slug], [products]);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        clearCart,
        isOpen,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        count: items.length,
        total,
        checkoutUrl,
        getProduct,
        loading,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
