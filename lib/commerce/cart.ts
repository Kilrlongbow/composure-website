// Client-side cart adapter selection. Imported only by the CartProvider.

import { mockCartAdapter } from "./mock/cart-adapter";
import { shopifyCartAdapter } from "./shopify";
import type { CartAdapter } from "./types";

export const cartAdapter: CartAdapter =
  process.env.NEXT_PUBLIC_COMMERCE_PROVIDER === "shopify" ? shopifyCartAdapter : mockCartAdapter;
