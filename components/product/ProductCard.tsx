"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { formatMoney } from "@/lib/commerce/format";
import { isCutout } from "@/lib/commerce/images";
import type { Product } from "@/lib/commerce/types";
import { ProductBounceCard } from "./ProductBounceCard";

export function ProductCard({ product }: { product: Product }) {
  const [active, setActive] = useState(false);
  const colours = Object.entries(product.swatches);
  const image = product.featuredImage;
  const collectionLabel: Record<string, string> = {
    dreamers: "Dreamer's",
    "ballerina-chaos-line": "Chaos Line",
    "ball-collection": "Ball",
    apollo: "Apollo",
    "the-crowd": "The Crowd",
    "stay-composed": "Holiday",
  };
  const label = product.collections.map((c) => collectionLabel[c]).find(Boolean);

  return (
    <Link
      href={`/shop/${product.handle}`}
      className="group block"
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
    >
      <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-bone-deep transition-colors duration-500 group-hover:bg-[#dcd6c9]">
        {isCutout(image) ? (
          <ProductBounceCard
            imageUrl={image.url}
            alt={image.altText}
            width={image.width}
            height={image.height}
            active={active}
            className="h-44 sm:h-60 xl:h-72"
          />
        ) : (
          <Image
            src={image.url}
            alt={image.altText}
            fill
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="object-cover transition-transform duration-[1.2s] ease-(--ease-calm) group-hover:scale-[1.04]"
          />
        )}
        {!product.availableForSale && (
          <span className="eyebrow absolute left-3 top-3 bg-ink px-2 py-1 text-bone">Sold out</span>
        )}
        {label && <span className="eyebrow absolute right-3 top-3 text-stone-dark">{label}</span>}
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-sm font-medium">{product.title}</h3>
          <p className="mt-1 text-xs text-stone-dark">
            {colours.length} {colours.length === 1 ? "colour" : "colours"}
          </p>
        </div>
        <p className="text-sm tabular-nums">{formatMoney(product.priceRange.minVariantPrice)}</p>
      </div>
      <ul className="mt-3 flex gap-1.5" aria-label="Available colours">
        {colours.map(([name, hex]) => (
          <li key={name} title={name} className="h-3 w-3 rounded-full ring-1 ring-ink/20" style={{ background: hex }}>
            <span className="sr-only">{name}</span>
          </li>
        ))}
      </ul>
    </Link>
  );
}
