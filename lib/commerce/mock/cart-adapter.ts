// Browser-side mock of Shopify's Cart API. Persists to localStorage so the
// bag survives reloads. Replaced by the Shopify adapter in Phase 3.

import type { Cart, CartAdapter, CartLine } from "../types";
import { products } from "./data";

const STORAGE_KEY = "composure.cart";

type StoredCart = { id: string; lines: { id: string; merchandiseId: string; quantity: number }[] };

function read(): StoredCart | undefined {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredCart) : undefined;
  } catch {
    return undefined;
  }
}

function write(cart: StoredCart) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Storage unavailable (private mode); the cart still works for this session.
  }
}

let memory: StoredCart | undefined;
const load = (id: string) => {
  const stored = memory ?? read();
  return stored && stored.id === id ? stored : undefined;
};
const save = (cart: StoredCart) => {
  memory = cart;
  write(cart);
};

function hydrate(stored: StoredCart): Cart {
  const lines: CartLine[] = stored.lines.flatMap((line) => {
    for (const product of products) {
      const variant = product.variants.find((v) => v.id === line.merchandiseId);
      if (variant) {
        return [
          {
            id: line.id,
            quantity: line.quantity,
            cost: {
              totalAmount: {
                amount: (Number(variant.price.amount) * line.quantity).toFixed(2),
                currencyCode: variant.price.currencyCode,
              },
            },
            merchandise: {
              id: variant.id,
              title: variant.title,
              selectedOptions: variant.selectedOptions,
              image: variant.image,
              product: { handle: product.handle, title: product.title },
              price: variant.price,
            },
          },
        ];
      }
    }
    return [];
  });

  const subtotal = lines.reduce((sum, l) => sum + Number(l.cost.totalAmount.amount), 0).toFixed(2);
  return {
    id: stored.id,
    checkoutUrl: `/checkout?cart=${encodeURIComponent(stored.id)}`,
    totalQuantity: lines.reduce((sum, l) => sum + l.quantity, 0),
    lines,
    cost: {
      subtotalAmount: { amount: subtotal, currencyCode: "EUR" },
      totalAmount: { amount: subtotal, currencyCode: "EUR" },
    },
  };
}

function mustLoad(id: string) {
  const stored = load(id);
  if (!stored) throw new Error(`Cart ${id} not found`);
  return stored;
}

export const mockCartAdapter: CartAdapter = {
  async getCart(cartId) {
    const stored = load(cartId);
    return stored ? hydrate(stored) : undefined;
  },

  async createCart() {
    const cart: StoredCart = { id: `mock-cart-${crypto.randomUUID()}`, lines: [] };
    save(cart);
    return hydrate(cart);
  },

  async addLines(cartId, lines) {
    const stored = mustLoad(cartId);
    for (const { merchandiseId, quantity } of lines) {
      const existing = stored.lines.find((l) => l.merchandiseId === merchandiseId);
      if (existing) existing.quantity += quantity;
      else stored.lines.push({ id: crypto.randomUUID(), merchandiseId, quantity });
    }
    save(stored);
    return hydrate(stored);
  },

  async updateLines(cartId, lines) {
    const stored = mustLoad(cartId);
    for (const { id, quantity } of lines) {
      const line = stored.lines.find((l) => l.id === id);
      if (line) line.quantity = quantity;
    }
    stored.lines = stored.lines.filter((l) => l.quantity > 0);
    save(stored);
    return hydrate(stored);
  },

  async removeLines(cartId, lineIds) {
    const stored = mustLoad(cartId);
    stored.lines = stored.lines.filter((l) => !lineIds.includes(l.id));
    save(stored);
    return hydrate(stored);
  },
};
