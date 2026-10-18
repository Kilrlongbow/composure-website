import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/editorial/Reveal";
import { container } from "@/components/layout/PageIntro";
import { ProductCard } from "@/components/product/ProductCard";
import { catalogue } from "@/lib/commerce";
import { getEntry, journal } from "@/lib/content/journal";

export function generateStaticParams() {
  return journal.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const entry = getEntry(slug);
  if (!entry) return {};
  return {
    title: entry.title,
    description: entry.excerpt,
    openGraph: { type: "article", images: [{ url: entry.cover.src, alt: entry.cover.alt }] },
  };
}

export default async function JournalEntryPage({ params }: PageProps<"/journal/[slug]">) {
  const { slug } = await params;
  const entry = getEntry(slug);
  if (!entry) notFound();

  const products = (await Promise.all((entry.products ?? []).map((h) => catalogue.getProduct(h)))).filter(
    (p) => p !== undefined,
  );
  const index = journal.findIndex((e) => e.slug === slug);
  const next = journal[(index + 1) % journal.length];

  return (
    <article>
      <header className={`${container} grid gap-10 pb-16 pt-32 md:grid-cols-2 md:items-end md:pt-40`}>
        <Reveal>
          <p className="eyebrow text-stone-dark">
            <Link href="/journal" className="hover:text-ink">
              Journal
            </Link>{" "}
            — {entry.format}
          </p>
          <h1 className="mt-5 font-display text-[clamp(3rem,7vw,6.5rem)] uppercase leading-[0.9]">{entry.title}</h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/75">{entry.excerpt}</p>
          <time dateTime={entry.date} className="mt-6 block text-sm text-stone-dark">
            {new Date(entry.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
          </time>
        </Reveal>
        <div className="relative aspect-[4/5] overflow-hidden bg-bone-deep">
          <Image
            src={entry.cover.src}
            alt={entry.cover.alt}
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </header>

      <div className={`${container} pb-24`}>
        <div className="mx-auto max-w-2xl">
          {entry.blocks.map((block, i) => {
            switch (block.type) {
              case "p":
                return (
                  <p key={i} className="my-6 text-lg leading-[1.8] text-ink/85">
                    {block.text}
                  </p>
                );
              case "h":
                return (
                  <h2 key={i} className="mb-2 mt-14 text-2xl font-medium">
                    {block.text}
                  </h2>
                );
              case "quote":
                return (
                  <blockquote key={i} className="my-14 border-l-2 border-accent pl-6">
                    <p className="text-[clamp(1.6rem,3vw,2.4rem)] font-light leading-tight">{block.text}</p>
                    {block.cite && <cite className="eyebrow mt-4 block not-italic text-stone-dark">{block.cite}</cite>}
                  </blockquote>
                );
              case "image":
                return (
                  <figure key={i} className="my-12">
                    <Image
                      src={block.src}
                      alt={block.alt}
                      width={block.width}
                      height={block.height}
                      className="w-full"
                    />
                    {block.caption && <figcaption className="mt-3 text-sm text-stone-dark">{block.caption}</figcaption>}
                  </figure>
                );
            }
          })}
        </div>
      </div>

      {products.length > 0 && (
        <section className={`${container} border-t border-ink/10 py-20`} aria-labelledby="pieces-heading">
          <h2 id="pieces-heading" className="font-display text-4xl uppercase">
            The pieces
          </h2>
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-6 lg:grid-cols-4">
            {products.map((p) => (
              <li key={p.handle}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {next && next.slug !== slug && (
        <Link href={`/journal/${next.slug}`} className="group block bg-ink text-bone">
          <div className={`${container} flex flex-col gap-4 py-16 md:flex-row md:items-end md:justify-between`}>
            <div>
              <p className="eyebrow text-bone/50">Next — {next.format}</p>
              <p className="mt-3 font-display text-4xl uppercase md:text-6xl">{next.title}</p>
            </div>
            <span className="eyebrow border-b border-bone/50 pb-1 group-hover:border-bone">Read</span>
          </div>
        </Link>
      )}
    </article>
  );
}
