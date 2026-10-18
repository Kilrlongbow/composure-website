// Phase 3: Shopify Storefront API provider.
//
// Implement CatalogueProvider and CartAdapter against the Storefront GraphQL API,
// mapping responses onto the types in ../types.ts. Components never change.
//
// Env (see .env.example):
//   SHOPIFY_STORE_DOMAIN                  e.g. composure.myshopify.com
//   SHOPIFY_STOREFRONT_ACCESS_TOKEN       server-side catalogue reads
//   NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN      browser cart calls
//   NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN  public Storefront token for the cart
//
// Mapping notes:
//   - Product.layer / category / details → product metafields (namespace "composure")
//   - Product.swatches → "Colour" option values + a swatch metafield
//   - Collection.line / story → collection metafields
//   - Cart.checkoutUrl → cart.checkoutUrl returned by Shopify (hand off to Shopify checkout)

import type { CartAdapter, CatalogueProvider } from "../types";

export const STOREFRONT_API_VERSION = "2026-10";

export const PRODUCT_FRAGMENT = /* GraphQL */ `
  fragment ProductFields on Product {
    id
    handle
    title
    description
    availableForSale
    productType
    tags
    updatedAt
    priceRange {
      minVariantPrice {
        amount
        currencyCode
      }
      maxVariantPrice {
        amount
        currencyCode
      }
    }
    featuredImage {
      url
      altText
      width
      height
    }
    images(first: 20) {
      nodes {
        url
        altText
        width
        height
      }
    }
    options {
      id
      name
      optionValues {
        name
      }
    }
    variants(first: 100) {
      nodes {
        id
        title
        availableForSale
        selectedOptions {
          name
          value
        }
        price {
          amount
          currencyCode
        }
        image {
          url
          altText
          width
          height
        }
      }
    }
    collections(first: 10) {
      nodes {
        handle
      }
    }
    seo {
      title
      description
    }
  }
`;

export const CART_FRAGMENT = /* GraphQL */ `
  fragment CartFields on Cart {
    id
    checkoutUrl
    totalQuantity
    cost {
      subtotalAmount {
        amount
        currencyCode
      }
      totalAmount {
        amount
        currencyCode
      }
    }
    lines(first: 100) {
      nodes {
        id
        quantity
        cost {
          totalAmount {
            amount
            currencyCode
          }
        }
        merchandise {
          ... on ProductVariant {
            id
            title
            selectedOptions {
              name
              value
            }
            image {
              url
              altText
              width
              height
            }
            price {
              amount
              currencyCode
            }
            product {
              handle
              title
            }
          }
        }
      }
    }
  }
`;

const notConfigured = () => {
  throw new Error(
    "Shopify provider is not implemented yet. Set COMMERCE_PROVIDER=mock or implement lib/commerce/shopify.",
  );
};

export const shopifyCatalogue: CatalogueProvider = {
  getProducts: async () => notConfigured(),
  getProduct: async () => notConfigured(),
  getCollections: async () => notConfigured(),
  getCollection: async () => notConfigured(),
};

export const shopifyCartAdapter: CartAdapter = {
  getCart: async () => notConfigured(),
  createCart: async () => notConfigured(),
  addLines: async () => notConfigured(),
  updateLines: async () => notConfigured(),
  removeLines: async () => notConfigured(),
};
