import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/editorial/Reveal";
import { container } from "@/components/layout/PageIntro";
import { ProductCard } from "@/components/product/ProductCard";
import { catalogue } from "@/lib/commerce";

export async function generateStaticParams() {
  const collections = await catalogue.getCollections();
  return collections.map((c) => ({ handle: c.handle }));
}

export async function generateMetadata({ params }: PageProps<"/collections/[handle]">): Promise<Metadata> {
  const { handle } = await params;
  const collection = await catalogue.getCollection(handle);
  if (!collection) return {};
  return {
    title: collection.seo.title,
    description: collection.seo.description,
    openGraph: { images: [{ url: collection.image.url, alt: collection.image.altText }] },
  };
}

export default async function CollectionPage({ params }: PageProps<"/collections/[handle]">) {
  const { handle } = await params;
  const collection = await catalogue.getCollection(handle);
  if (!collection) notFound();
  const products = await catalogue.getProducts({ collection: handle });

  return (
    <>
      {/* Editorial opening: the idea before the products */}
      <section className="relative isolate flex min-h-[92svh] items-end overflow-hidden bg-ink text-bone">
        <Image
          src={collection.image.url}
          alt={collection.image.altText}
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover opacity-70"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />
        <div className={`${container} w-full pb-14 pt-32`}>
          <Reveal>
            <p className="eyebrow text-bone/70">Collection — {collection.line}</p>
            <h1 className="mt-4 font-display text-[clamp(4rem,14vw,13rem)] uppercase leading-[0.85]">
              {collection.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-bone/80">{collection.description}</p>
          </Reveal>
        </div>
      </section>

      <section className={`${container} grid gap-10 py-24 md:grid-cols-[1fr_1.5fr] md:py-32`}>
        <p className="eyebrow text-stone-dark">The idea</p>
        <div className="space-y-6">
          {collection.story.map((para, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <p
                className={
                  i === 0
                    ? "text-[clamp(1.6rem,3vw,2.6rem)] font-light leading-tight"
                    : "max-w-xl text-lg leading-relaxed text-ink/80"
                }
              >
                {para}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={`${container} pb-28`} aria-labelledby="pieces-heading">
        <div className="flex items-end justify-between border-b border-ink/10 pb-5">
          <h2 id="pieces-heading" className="font-display text-4xl uppercase">
            The pieces
          </h2>
          <p className="text-sm text-stone-dark">{products.length} pieces</p>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-6 lg:grid-cols-4">
          {products.map((p) => (
            <li key={p.handle}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
