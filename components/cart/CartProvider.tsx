"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { cartAdapter } from "@/lib/commerce/cart";
import type { Cart } from "@/lib/commerce/types";

const CART_ID_KEY = "composure.cartId";

interface CartContextValue {
  cart: Cart | undefined;
  isOpen: boolean;
  pending: boolean;
  open: () => void;
  close: () => void;
  addItem: (merchandiseId: string, quantity?: number) => Promise<void>;
  updateQuantity: (lineId: string, quantity: number) => Promise<void>;
  removeLine: (lineId: string) => Promise<void>;
  reset: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function storedCartId() {
  try {
    return window.localStorage.getItem(CART_ID_KEY);
  } catch {
    return null;
  }
}

function storeCartId(id: string | null) {
  try {
    if (id) window.localStorage.setItem(CART_ID_KEY, id);
    else window.localStorage.removeItem(CART_ID_KEY);
  } catch {
    // ignore
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Cart>();
  const [isOpen, setIsOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const cartRef = useRef<Cart | undefined>(undefined);

  useEffect(() => {
    cartRef.current = cart;
  }, [cart]);

  useEffect(() => {
    const id = storedCartId();
    if (!id) return;
    cartAdapter.getCart(id).then((c) => {
      if (c) setCart(c);
      else storeCartId(null);
    });
  }, []);

  const ensureCart = useCallback(async () => {
    if (cartRef.current) return cartRef.current;
    const created = await cartAdapter.createCart();
    storeCartId(created.id);
    cartRef.current = created;
    return created;
  }, []);

  const run = useCallback(async (op: () => Promise<Cart>) => {
    setPending(true);
    try {
      setCart(await op());
    } finally {
      setPending(false);
    }
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      cart,
      isOpen,
      pending,
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
      addItem: async (merchandiseId, quantity = 1) => {
        await run(async () => {
          const c = await ensureCart();
          return cartAdapter.addLines(c.id, [{ merchandiseId, quantity }]);
        });
        setIsOpen(true);
      },
      updateQuantity: (lineId, quantity) =>
        run(async () => {
          const c = await ensureCart();
          return quantity <= 0
            ? cartAdapter.removeLines(c.id, [lineId])
            : cartAdapter.updateLines(c.id, [{ id: lineId, quantity }]);
        }),
      removeLine: (lineId) =>
        run(async () => {
          const c = await ensureCart();
          return cartAdapter.removeLines(c.id, [lineId]);
        }),
      reset: () => {
        storeCartId(null);
        setCart(undefined);
      },
    }),
    [cart, isOpen, pending, run, ensureCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
