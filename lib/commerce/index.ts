// The single entry point components use for commerce data.
// Swap providers with COMMERCE_PROVIDER / NEXT_PUBLIC_COMMERCE_PROVIDER ("mock" | "shopify").

import { mockCatalogue } from "./mock/catalogue-provider";
import { shopifyCatalogue } from "./shopify";
import type { CatalogueProvider } from "./types";

export * from "./types";
export { formatMoney } from "./format";

const provider = process.env.COMMERCE_PROVIDER ?? "mock";

export const catalogue: CatalogueProvider = provider === "shopify" ? shopifyCatalogue : mockCatalogue;
