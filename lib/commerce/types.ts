// Shopify Storefront API–shaped types. Components depend only on these,
// never on where the data came from (mock file today, Shopify later).

export type CurrencyCode = "EUR";

export interface Money {
  amount: string;
  currencyCode: CurrencyCode;
}

export interface Image {
  url: string;
  altText: string;
  width: number;
  height: number;
}

export interface SelectedOption {
  name: string;
  value: string;
}

export interface ProductOption {
  id: string;
  name: string;
  values: string[];
}

export interface ProductVariant {
  id: string;
  title: string;
  availableForSale: boolean;
  selectedOptions: SelectedOption[];
  price: Money;
  image?: Image;
}

/** The three layers of the Composure range. */
export type ProductLayer = "foundations" | "expressions" | "extensions";

export interface ProductDetails {
  /** Short explanation of the design idea behind the piece. */
  story: string;
  fabric: string;
  fit: string;
  care: string[];
}

export interface Product {
  id: string;
  handle: string;
  title: string;
  description: string;
  category: string;
  layer: ProductLayer;
  availableForSale: boolean;
  priceRange: { minVariantPrice: Money; maxVariantPrice: Money };
  featuredImage: Image;
  images: Image[];
  options: ProductOption[];
  variants: ProductVariant[];
  /** Colour name → swatch hex, used for colour dots. */
  swatches: Record<string, string>;
  tags: string[];
  collections: string[];
  details: ProductDetails;
  seo: { title: string; description: string };
  updatedAt: string;
}

export interface Collection {
  handle: string;
  title: string;
  /** One-line idea behind the collection. */
  line: string;
  description: string;
  story: string[];
  image: Image;
  seo: { title: string; description: string };
}

export interface CartLine {
  id: string;
  quantity: number;
  cost: { totalAmount: Money };
  merchandise: {
    id: string;
    title: string;
    selectedOptions: SelectedOption[];
    image?: Image;
    product: { handle: string; title: string };
    price: Money;
  };
}

export interface Cart {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  lines: CartLine[];
  cost: { subtotalAmount: Money; totalAmount: Money };
}

export type ProductSort = "featured" | "price-asc" | "price-desc" | "newest";

export interface ProductQuery {
  collection?: string;
  layer?: ProductLayer;
  category?: string;
  size?: string;
  query?: string;
  sort?: ProductSort;
}

/** Read-side catalogue contract. A Shopify provider implements the same shape. */
export interface CatalogueProvider {
  getProducts(query?: ProductQuery): Promise<Product[]>;
  getProduct(handle: string): Promise<Product | undefined>;
  getCollections(): Promise<Collection[]>;
  getCollection(handle: string): Promise<Collection | undefined>;
}

/** Cart contract. Mirrors Shopify's Cart API mutations. */
export interface CartAdapter {
  getCart(cartId: string): Promise<Cart | undefined>;
  createCart(): Promise<Cart>;
  addLines(cartId: string, lines: { merchandiseId: string; quantity: number }[]): Promise<Cart>;
  updateLines(cartId: string, lines: { id: string; quantity: number }[]): Promise<Cart>;
  removeLines(cartId: string, lineIds: string[]): Promise<Cart>;
}
