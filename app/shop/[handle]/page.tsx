import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { container } from "@/components/layout/PageIntro";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductView } from "@/components/product/ProductView";
import { catalogue } from "@/lib/commerce";

export async function generateStaticParams() {
  const products = await catalogue.getProducts();
  return products.map((p) => ({ handle: p.handle }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[handle]">): Promise<Metadata> {
  const { handle } = await params;
  const product = await catalogue.getProduct(handle);
  if (!product) return {};
  return {
    title: product.seo.title,
    description: product.seo.description,
    openGraph: { title: product.seo.title, description: product.seo.description },
  };
}

export default async function ProductPage({ params }: PageProps<"/shop/[handle]">) {
  const { handle } = await params;
  const product = await catalogue.getProduct(handle);
  if (!product) notFound();

  // Same range first, then the rest.
  const related = (await catalogue.getProducts())
    .filter((p) => p.handle !== product.handle)
    .sort((a, b) => Number(b.layer === product.layer) - Number(a.layer === product.layer))
    .slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    brand: { "@type": "Brand", name: "Composure" },
    category: product.category,
    image: product.images.map((i) => i.url),
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: product.priceRange.minVariantPrice.currencyCode,
      lowPrice: product.priceRange.minVariantPrice.amount,
      highPrice: product.priceRange.maxVariantPrice.amount,
      availability: product.availableForSale ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className={`${container} pb-24 pt-24 md:pt-28`}>
        <nav aria-label="Breadcrumb" className="eyebrow mb-6 flex gap-2 text-stone-dark">
          <Link href="/shop" className="hover:text-ink">
            Shop
          </Link>
          <span aria-hidden>/</span>
          <span className="text-ink">{product.title}</span>
        </nav>
        <ProductView product={product} />
      </div>

      {related.length > 0 && (
        <section className={`${container} border-t border-ink/10 py-20`} aria-labelledby="related-heading">
          <h2 id="related-heading" className="font-display text-4xl uppercase">
            Wear it with
          </h2>
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-6 lg:grid-cols-4">
            {related.map((p) => (
              <li key={p.handle}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
