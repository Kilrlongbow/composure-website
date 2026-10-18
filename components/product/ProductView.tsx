"use client";

import { useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { formatMoney } from "@/lib/commerce/format";
import Image from "next/image";
import { imagesForColour, isCutout } from "@/lib/commerce/images";
import type { Product } from "@/lib/commerce/types";
import { ProductBounceCard } from "./ProductBounceCard";
import { SizeGuideDialog } from "./SizeGuideDialog";

export function ProductView({ product }: { product: Product }) {
  const { addItem, pending } = useCart();
  const colours = product.options.find((o) => o.name === "Colour")?.values ?? [];
  const sizes = product.options.find((o) => o.name === "Size")?.values ?? [];
  const singleSize = sizes.length === 1;

  const [colour, setColour] = useState(colours[0]);
  const [size, setSize] = useState<string | undefined>(singleSize ? sizes[0] : undefined);
  const [imageIndex, setImageIndex] = useState(0);
  const [hover, setHover] = useState(false);
  const [error, setError] = useState<string>();

  const variantFor = (c: string, s: string) =>
    product.variants.find((v) =>
      v.selectedOptions.every((o) => (o.name === "Colour" ? o.value === c : o.name === "Size" ? o.value === s : true)),
    );
  const variant = size ? variantFor(colour, size) : undefined;

  const images = imagesForColour(product, colour);
  const active = images[imageIndex] ?? images[0] ?? product.featuredImage;

  const chooseColour = (c: string) => {
    setColour(c);
    setImageIndex(0);
    // Keep the size only if it exists in the new colour.
    if (size && !variantFor(c, size)?.availableForSale && !singleSize) setSize(undefined);
  };

  const onAdd = async () => {
    if (!size) {
      setError("Select a size to continue.");
      return;
    }
    if (!variant?.availableForSale) return;
    setError(undefined);
    await addItem(variant.id);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
      {/* Gallery */}
      <div>
        <div
          className="relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-bone-deep lg:aspect-[5/5]"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          {isCutout(active) ? (
            <ProductBounceCard
              imageUrl={active.url}
              alt={active.altText}
              width={active.width}
              height={active.height}
              sizes="(min-width: 1024px) 50vw, 100vw"
              priority
              active={hover}
              className="h-[24rem] md:h-[34rem]"
            />
          ) : (
            <Image
              key={active.url}
              src={active.url}
              alt={active.altText}
              fill
              priority
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          )}
          <p
            className={`eyebrow absolute bottom-4 left-4 ${isCutout(active) ? "text-stone-dark" : "bg-bone/80 px-2 py-1"}`}
          >
            {colour} — {imageIndex + 1}/{images.length}
          </p>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-6">
          {images.map((img, i) => (
            <button
              key={img.url}
              onClick={() => setImageIndex(i)}
              aria-label={`Show image ${i + 1}: ${img.altText}`}
              aria-pressed={imageIndex === i}
              className={`relative flex aspect-square items-center justify-center overflow-hidden bg-bone-deep ring-inset transition ${
                imageIndex === i ? "ring-1 ring-ink" : "opacity-70 hover:opacity-100"
              }`}
            >
              <Image
                src={img.url}
                alt=""
                fill
                sizes="120px"
                className={isCutout(img) ? "object-contain p-1.5" : "object-cover"}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Buy box */}
      <div className="lg:sticky lg:top-24 lg:self-start">
        <p className="eyebrow text-stone-dark">{product.category}</p>
        <h1 className="mt-3 font-display text-5xl uppercase leading-[0.92] md:text-6xl">{product.title}</h1>
        <p className="mt-4 text-xl tabular-nums">{formatMoney(product.priceRange.minVariantPrice)}</p>
        <p className="mt-6 max-w-md leading-relaxed text-ink/80">{product.description}</p>

        <fieldset className="mt-8">
          <legend className="eyebrow mb-3">
            Colour <span className="text-stone-dark">— {colour}</span>
          </legend>
          <div className="flex gap-3">
            {colours.map((c) => (
              <label key={c} className="cursor-pointer">
                <input
                  type="radio"
                  name="colour"
                  value={c}
                  checked={colour === c}
                  onChange={() => chooseColour(c)}
                  className="peer sr-only"
                />
                <span
                  className="block h-9 w-9 rounded-full ring-1 ring-ink/20 ring-offset-2 ring-offset-bone transition peer-checked:ring-2 peer-checked:ring-ink peer-focus-visible:outline-2 peer-focus-visible:outline-accent"
                  style={{ background: product.swatches[c] }}
                />
                <span className="sr-only">{c}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {!singleSize && (
          <fieldset className="mt-8">
            <div className="mb-3 flex items-center justify-between">
              <legend className="eyebrow">Size</legend>
              <SizeGuideDialog fit={product.details.fit} />
            </div>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {sizes.map((s) => {
                const available = variantFor(colour, s)?.availableForSale ?? false;
                return (
                  <label key={s} className={available ? "cursor-pointer" : "cursor-not-allowed"}>
                    <input
                      type="radio"
                      name="size"
                      value={s}
                      checked={size === s}
                      disabled={!available}
                      onChange={() => {
                        setSize(s);
                        setError(undefined);
                      }}
                      className="peer sr-only"
                    />
                    <span
                      className={`flex h-12 items-center justify-center border text-sm transition peer-checked:border-ink peer-checked:bg-ink peer-checked:text-bone peer-focus-visible:outline-2 peer-focus-visible:outline-accent ${
                        available ? "border-ink/25 hover:border-ink" : "border-ink/10 text-ink/30 line-through"
                      }`}
                    >
                      {s}
                    </span>
                    {!available && <span className="sr-only">(sold out)</span>}
                  </label>
                );
              })}
            </div>
          </fieldset>
        )}

        <button
          onClick={onAdd}
          disabled={pending || (variant !== undefined && !variant.availableForSale)}
          className="eyebrow mt-8 w-full bg-ink py-5 text-bone transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:bg-stone"
        >
          {variant && !variant.availableForSale
            ? "Sold out"
            : pending
              ? "Adding…"
              : size
                ? `Add to bag — ${formatMoney(product.priceRange.minVariantPrice)}`
                : "Select a size"}
        </button>
        {error && (
          <p role="alert" className="mt-3 text-sm text-accent">
            {error}
          </p>
        )}
        <p className="mt-4 text-xs text-stone-dark">Free EU delivery over €150. 30-day returns.</p>

        <div className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
          <Detail title="The design" open>
            <p>{product.details.story}</p>
          </Detail>
          <Detail title="Fabric & care">
            <p>{product.details.fabric}</p>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              {product.details.care.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </Detail>
          <Detail title="Fit">
            <p>{product.details.fit}</p>
          </Detail>
          <Detail title="Delivery & returns">
            <p>
              Delivery across the EU in 2–5 working days. Free over €150. Returns accepted within 30 days in original
              condition.
            </p>
          </Detail>
        </div>
      </div>
    </div>
  );
}

function Detail({ title, children, open }: { title: string; children: React.ReactNode; open?: boolean }) {
  return (
    <details className="group py-5" open={open}>
      <summary className="eyebrow flex cursor-pointer list-none items-center justify-between">
        {title}
        <span className="text-base transition-transform group-open:rotate-45" aria-hidden>
          +
        </span>
      </summary>
      <div className="mt-4 text-sm leading-relaxed text-ink/80">{children}</div>
    </details>
  );
}
