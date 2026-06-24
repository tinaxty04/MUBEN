// ── Shopify Storefront API cart operations ────────────────────────────────────
// All functions are pure async and do not touch React state.
// CartContext calls these and manages UI state separately.

import { storefrontFetch } from "./client";
import {
  CART_CREATE,
  CART_LINES_ADD,
  CART_LINES_REMOVE,
  CART_LINES_UPDATE,
  GET_CART,
} from "./queries";
import type { ShopifyCart, ShopifyUserError } from "./types";

const CART_ID_KEY = "muben_shopify_cart_id";

// ── Persist cart ID ───────────────────────────────────────────────────────────

export function getStoredCartId(): string | null {
  return localStorage.getItem(CART_ID_KEY);
}

export function setStoredCartId(cartId: string) {
  localStorage.setItem(CART_ID_KEY, cartId);
}

export function clearStoredCartId() {
  localStorage.removeItem(CART_ID_KEY);
}

// ── Cart operations ───────────────────────────────────────────────────────────

interface CartCreateResult {
  cartCreate: { cart: ShopifyCart; userErrors: ShopifyUserError[] };
}

export async function createCart(
  lines: Array<{ merchandiseId: string; quantity: number }>
): Promise<ShopifyCart> {
  const data = await storefrontFetch<CartCreateResult>(CART_CREATE, {
    input: { lines },
  });
  if (data.cartCreate.userErrors.length) {
    throw new Error(data.cartCreate.userErrors.map((e) => e.message).join("; "));
  }
  const cart = data.cartCreate.cart;
  setStoredCartId(cart.id);
  return cart;
}

interface CartLinesAddResult {
  cartLinesAdd: { cart: ShopifyCart; userErrors: ShopifyUserError[] };
}

export async function cartLinesAdd(
  cartId: string,
  lines: Array<{ merchandiseId: string; quantity: number }>
): Promise<ShopifyCart> {
  const data = await storefrontFetch<CartLinesAddResult>(CART_LINES_ADD, {
    cartId,
    lines,
  });
  if (data.cartLinesAdd.userErrors.length) {
    throw new Error(data.cartLinesAdd.userErrors.map((e) => e.message).join("; "));
  }
  return data.cartLinesAdd.cart;
}

interface CartLinesRemoveResult {
  cartLinesRemove: { cart: ShopifyCart; userErrors: ShopifyUserError[] };
}

export async function cartLinesRemove(
  cartId: string,
  lineIds: string[]
): Promise<ShopifyCart> {
  const data = await storefrontFetch<CartLinesRemoveResult>(CART_LINES_REMOVE, {
    cartId,
    lineIds,
  });
  if (data.cartLinesRemove.userErrors.length) {
    throw new Error(data.cartLinesRemove.userErrors.map((e) => e.message).join("; "));
  }
  return data.cartLinesRemove.cart;
}

interface CartLinesUpdateResult {
  cartLinesUpdate: { cart: ShopifyCart; userErrors: ShopifyUserError[] };
}

export async function cartLinesUpdate(
  cartId: string,
  lines: Array<{ id: string; quantity: number }>
): Promise<ShopifyCart> {
  const data = await storefrontFetch<CartLinesUpdateResult>(CART_LINES_UPDATE, {
    cartId,
    lines,
  });
  if (data.cartLinesUpdate.userErrors.length) {
    throw new Error(data.cartLinesUpdate.userErrors.map((e) => e.message).join("; "));
  }
  return data.cartLinesUpdate.cart;
}

interface GetCartResult {
  cart: ShopifyCart | null;
}

export async function getCart(cartId: string): Promise<ShopifyCart | null> {
  const data = await storefrontFetch<GetCartResult>(GET_CART, { cartId });
  return data.cart;
}

// ── Add to cart — create or append ───────────────────────────────────────────
// High-level helper used by CartContext. Finds or creates a cart, then adds the
// given variant. Returns the updated cart.

export async function addToCart(
  variantId: string,
  quantity = 1
): Promise<ShopifyCart> {
  const existingCartId = getStoredCartId();

  if (existingCartId) {
    try {
      return await cartLinesAdd(existingCartId, [
        { merchandiseId: variantId, quantity },
      ]);
    } catch {
      // Cart may have expired — create a fresh one
      clearStoredCartId();
    }
  }

  return createCart([{ merchandiseId: variantId, quantity }]);
}

export async function removeFromCart(
  lineId: string
): Promise<ShopifyCart | null> {
  const cartId = getStoredCartId();
  if (!cartId) return null;
  return cartLinesRemove(cartId, [lineId]);
}
