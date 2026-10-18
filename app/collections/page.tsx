import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/editorial/Reveal";
import { container, PageIntro } from "@/components/layout/PageIntro";
import { catalogue } from "@/lib/commerce";

export const metadata: Metadata = {
  title: "Collections",
  description: "Each Composure collection begins with an idea, told inside the same mark.",
};

export default async function CollectionsPage() {
  const collections = await catalogue.getCollections();
  return (
    <>
      <PageIntro eyebrow="Collections" title="Ideas you can wear">
        Every collection starts with a sentence and a feeling. The products follow.
      </PageIntro>
      <ul className={`${container} grid gap-6 pb-28 md:grid-cols-3`}>
        {collections.map((c, i) => (
          <Reveal as="li" key={c.handle} delay={i * 0.08}>
            <Link href={`/collections/${c.handle}`} className="group block">
              <div className="relative aspect-[3/4] overflow-hidden bg-ink">
                <Image
                  src={c.image.url}
                  alt={c.image.altText}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover opacity-85 transition duration-[1.2s] ease-(--ease-calm) group-hover:scale-[1.03] group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-bone">
                  <p className="eyebrow text-bone/70">{c.line}</p>
                  <h2 className="mt-2 font-display text-5xl uppercase">{c.title}</h2>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink/75">{c.description}</p>
            </Link>
          </Reveal>
        ))}
      </ul>
    </>
  );
}
