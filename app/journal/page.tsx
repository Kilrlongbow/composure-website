import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/editorial/Reveal";
import { container, PageIntro } from "@/components/layout/PageIntro";
import { journal } from "@/lib/content/journal";

export const metadata: Metadata = {
  title: "Journal",
  description: "Field Notes, Behind the Pieces and People in Composure.",
};

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default function JournalPage() {
  const [lead, ...rest] = journal;
  return (
    <>
      <PageIntro eyebrow="Journal" title="Field Notes">
        Reflections on identity, perspective and growth. The process behind each piece. The people working towards
        something of their own.
      </PageIntro>

      <div className={`${container} pb-28`}>
        <Reveal>
          <Link href={`/journal/${lead.slug}`} className="group grid gap-8 md:grid-cols-2 md:items-end">
            <div className="relative aspect-[4/5] overflow-hidden bg-bone-deep md:aspect-[5/6]">
              <Image
                src={lead.cover.src}
                alt={lead.cover.alt}
                fill
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-[1.2s] ease-(--ease-calm) group-hover:scale-[1.03]"
              />
            </div>
            <div className="pb-4">
              <p className="eyebrow text-stone-dark">
                {lead.format} — {formatDate(lead.date)}
              </p>
              <h2 className="mt-4 font-display text-5xl uppercase leading-[0.92] md:text-7xl">{lead.title}</h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/75">{lead.excerpt}</p>
              <span className="eyebrow mt-8 inline-block border-b border-ink pb-1">Read</span>
            </div>
          </Link>
        </Reveal>

        <ul className="mt-24 grid gap-x-6 gap-y-16 md:grid-cols-3">
          {rest.map((entry, i) => (
            <Reveal as="li" key={entry.slug} delay={i * 0.08}>
              <Link href={`/journal/${entry.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-bone-deep">
                  <Image
                    src={entry.cover.src}
                    alt={entry.cover.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-[1.2s] ease-(--ease-calm) group-hover:scale-[1.03]"
                  />
                </div>
                <p className="eyebrow mt-5 text-stone-dark">{entry.format}</p>
                <h3 className="mt-2 text-2xl font-medium">{entry.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{entry.excerpt}</p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </>
  );
}
