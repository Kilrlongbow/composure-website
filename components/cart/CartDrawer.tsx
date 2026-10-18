"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { formatMoney } from "@/lib/commerce/format";
import { isCutout } from "@/lib/commerce/images";
import { useCart } from "./CartProvider";

export function CartDrawer() {
  const { cart, isOpen, close, updateQuantity, removeLine, pending } = useCart();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, close]);

  const lines = cart?.lines ?? [];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50">
          <motion.button
            aria-label="Close bag"
            className="absolute inset-0 cursor-default bg-ink/40 backdrop-blur-[2px]"
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Your bag"
            tabIndex={-1}
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-bone shadow-2xl outline-none"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
              <p className="eyebrow">Bag ({cart?.totalQuantity ?? 0})</p>
              <button onClick={close} className="eyebrow underline-offset-4 hover:underline">
                Close
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
                <p className="text-2xl font-light">Your bag is empty.</p>
                <p className="max-w-xs text-sm text-stone-dark">Nothing here yet. That is allowed too.</p>
                <Link
                  href="/shop"
                  onClick={close}
                  className="eyebrow bg-ink px-6 py-4 text-bone transition-colors hover:bg-accent"
                >
                  Shop all
                </Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-ink/10 overflow-y-auto px-6">
                  {lines.map((line) => (
                    <li key={line.id} className="flex gap-4 py-5">
                      <Link
                        href={`/shop/${line.merchandise.product.handle}`}
                        onClick={close}
                        className="relative flex h-28 w-24 shrink-0 items-center justify-center overflow-hidden bg-bone-deep"
                      >
                        {line.merchandise.image && (
                          <Image
                            src={line.merchandise.image.url}
                            alt={line.merchandise.image.altText}
                            fill
                            sizes="96px"
                            className={isCutout(line.merchandise.image) ? "object-contain p-1" : "object-cover"}
                          />
                        )}
                      </Link>
                      <div className="flex flex-1 flex-col">
                        <div className="flex justify-between gap-3">
                          <p className="text-sm font-medium">{line.merchandise.product.title}</p>
                          <p className="text-sm">{formatMoney(line.cost.totalAmount)}</p>
                        </div>
                        <p className="mt-1 text-xs text-stone-dark">{line.merchandise.title}</p>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center border border-ink/20">
                            <button
                              aria-label={`Decrease quantity of ${line.merchandise.product.title}`}
                              className="h-8 w-8 disabled:opacity-40"
                              disabled={pending}
                              onClick={() => updateQuantity(line.id, line.quantity - 1)}
                            >
                              −
                            </button>
                            <span className="w-8 text-center text-sm" aria-live="polite">
                              {line.quantity}
                            </span>
                            <button
                              aria-label={`Increase quantity of ${line.merchandise.product.title}`}
                              className="h-8 w-8 disabled:opacity-40"
                              disabled={pending}
                              onClick={() => updateQuantity(line.id, line.quantity + 1)}
                            >
                              +
                            </button>
                          </div>
                          <button
                            onClick={() => removeLine(line.id)}
                            className="text-xs text-stone-dark underline underline-offset-4 hover:text-ink"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="space-y-4 border-t border-ink/10 px-6 py-6">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span>{cart && formatMoney(cart.cost.subtotalAmount)}</span>
                  </div>
                  <p className="text-xs text-stone-dark">Shipping and taxes calculated at checkout.</p>
                  <Link
                    href={cart?.checkoutUrl ?? "/checkout"}
                    onClick={close}
                    className="eyebrow block w-full bg-ink py-4 text-center text-bone transition-colors hover:bg-accent"
                  >
                    Checkout
                  </Link>
                </div>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
