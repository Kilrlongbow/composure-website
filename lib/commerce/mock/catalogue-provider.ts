import type { CatalogueProvider, Product, ProductQuery } from "../types";
import { collections, products } from "./data";

const price = (p: Product) => Number(p.priceRange.minVariantPrice.amount);

function matchesQuery(p: Product, q: string) {
  const haystack = [p.title, p.description, p.category, p.layer, ...p.tags, ...p.options.flatMap((o) => o.values)]
    .join(" ")
    .toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => haystack.includes(term));
}

export const mockCatalogue: CatalogueProvider = {
  async getProducts(query: ProductQuery = {}) {
    let result = products.filter((p) => {
      if (query.collection && !p.collections.includes(query.collection)) return false;
      if (query.layer && p.layer !== query.layer) return false;
      if (query.category && p.category !== query.category) return false;
      if (
        query.size &&
        !p.variants.some((v) => v.availableForSale && v.selectedOptions.some((o) => o.value === query.size))
      )
        return false;
      if (query.query && !matchesQuery(p, query.query)) return false;
      return true;
    });

    switch (query.sort) {
      case "price-asc":
        result = [...result].sort((a, b) => price(a) - price(b));
        break;
      case "price-desc":
        result = [...result].sort((a, b) => price(b) - price(a));
        break;
      case "newest":
        result = [...result].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
        break;
    }
    return result;
  },

  async getProduct(handle) {
    return products.find((p) => p.handle === handle);
  },

  async getCollections() {
    return collections;
  },

  async getCollection(handle) {
    return collections.find((c) => c.handle === handle);
  },
};
