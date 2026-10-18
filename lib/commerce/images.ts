import type { Image, Product } from "./types";

/**
 * A cutout is a transparent product render (floats on the page, bounces).
 * Anything else is a photograph and is shown edge to edge.
 */
export const isCutout = (img: Image) => /\/cutouts\/|\.(png|svg)(\?|$)/i.test(img.url);

/**
 * Images for one colourway. Convention (mock and Shopify alike): an image belongs
 * to a colour when its alt text names that colour. Images that name no colour
 * of the product (group shots, details) are shared by every colourway.
 */
export function imagesForColour(product: Product, colour: string): Image[] {
  const colours = product.options.find((o) => o.name === "Colour")?.values ?? [];
  const names = (img: Image) => colours.filter((c) => new RegExp(`\\b${c}\\b`, "i").test(img.altText));
  const matches = product.images.filter((img) => {
    const n = names(img);
    return n.length === 0 || n.includes(colour);
  });
  return matches.length ? matches : product.images;
}
