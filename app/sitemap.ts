import type { MetadataRoute } from "next";
import { catalogue } from "@/lib/commerce";
import { journal } from "@/lib/content/journal";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, collections] = await Promise.all([catalogue.getProducts(), catalogue.getCollections()]);
  const pages = [
    "",
    "/shop",
    "/collections",
    "/philosophy",
    "/journal",
    "/community",
    "/size-guide",
    "/shipping-returns",
    "/contact",
  ];
  return [
    ...pages.map((p) => ({ url: `${base}${p}` })),
    ...collections.map((c) => ({ url: `${base}/collections/${c.handle}` })),
    ...products.map((p) => ({ url: `${base}/shop/${p.handle}`, lastModified: p.updatedAt })),
    ...journal.map((e) => ({ url: `${base}/journal/${e.slug}`, lastModified: e.date })),
  ];
}
