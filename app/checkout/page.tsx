"use client";

// Preview checkout for the mock provider only. With Shopify connected, the bag's
// "Checkout" button goes straight to the checkoutUrl Shopify returns.

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Mark } from "@/components/brand/Brand";
import { useCart } from "@/components/cart/CartProvider";
import { formatMoney } from "@/lib/commerce/format";

export default function CheckoutPage() {
  const { cart, reset } = useCart();
  const [placed, setPlaced] = useState<string>();

  if (placed) {
    return (
      <div className="mx-auto flex min-h-[80svh] max-w-xl flex-col items-center justify-center px-4 pt-24 text-center">
        <Mark size={56} className="text-accent" />
        <h1 className="mt-8 font-display text-5xl uppercase">Thank you</h1>
        <p className="mt-4 text-ink/75">Test order {placed} complete. No payment was taken.</p>
        <Link href="/shop" className="eyebrow mt-10 bg-ink px-8 py-4 text-bone hover:bg-accent">
          Continue
        </Link>
      </div>
    );
  }

  const lines = cart?.lines ?? [];

  return (
    <div className="mx-auto max-w-3xl px-4 pb-28 pt-32 md:pt-40">
      <p className="eyebrow text-stone-dark">Checkout — preview</p>
      <h1 className="mt-4 font-display text-5xl uppercase md:text-6xl">Order summary</h1>
      <p className="mt-4 max-w-lg text-sm leading-relaxed text-stone-dark">
        This is a preview of the purchase flow. Once the Shopify store is connected, payment, delivery and taxes are
        handled by Shopify&apos;s secure checkout.
      </p>

      {lines.length === 0 ? (
        <p className="mt-16 text-lg">
          Your bag is empty.{" "}
          <Link href="/shop" className="underline underline-offset-4">
            Shop all
          </Link>
        </p>
      ) : (
        <>
          <ul className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
            {lines.map((l) => (
              <li key={l.id} className="flex items-center gap-4 py-4">
                {l.merchandise.image && (
                  <span className="relative h-16 w-14 shrink-0 overflow-hidden bg-bone-deep">
                    <Image src={l.merchandise.image.url} alt="" fill sizes="56px" className="object-contain p-1" />
                  </span>
                )}
                <div className="flex-1">
                  <p className="text-sm font-medium">{l.merchandise.product.title}</p>
                  <p className="text-xs text-stone-dark">
                    {l.merchandise.title} × {l.quantity}
                  </p>
                </div>
                <p className="text-sm tabular-nums">{formatMoney(l.cost.totalAmount)}</p>
              </li>
            ))}
          </ul>
          <dl className="mt-6 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd className="tabular-nums">{cart && formatMoney(cart.cost.subtotalAmount)}</dd>
            </div>
            <div className="flex justify-between text-stone-dark">
              <dt>Delivery</dt>
              <dd>{cart && Number(cart.cost.subtotalAmount.amount) >= 150 ? "Free" : "Calculated by Shopify"}</dd>
            </div>
          </dl>
          <button
            onClick={() => {
              setPlaced(`#C${Date.now().toString().slice(-6)}`);
              reset();
            }}
            className="eyebrow mt-10 w-full bg-ink py-5 text-bone transition-colors hover:bg-accent"
          >
            Complete test order
          </button>
        </>
      )}
    </div>
  );
}
