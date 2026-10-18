import Image from "next/image";
import Link from "next/link";
import { Mark, Signature } from "@/components/brand/Brand";
import { Manifesto } from "@/components/editorial/Manifesto";
import { Marquee } from "@/components/editorial/Marquee";
import { NewsletterSignup } from "@/components/editorial/NewsletterSignup";
import { Reveal } from "@/components/editorial/Reveal";
import { Hero } from "@/components/hero/Hero";
import { container } from "@/components/layout/PageIntro";
import { ProductCard } from "@/components/product/ProductCard";
import { catalogue } from "@/lib/commerce";
import { brand, manifesto, shortStory } from "@/lib/content/brand";
import { journal } from "@/lib/content/journal";

const markStories = ["ballerina-chaos-line", "ball-collection", "apollo", "the-crowd"];

export default async function Home() {
  const [dreamers, dreamersCollection, collections] = await Promise.all([
    catalogue.getProducts({ collection: "dreamers" }),
    catalogue.getCollection("dreamers"),
    catalogue.getCollections(),
  ]);
  const featured = dreamers.slice(0, 4);
  const stories = markStories.map((h) => collections.find((c) => c.handle === h)).filter((c) => c !== undefined);
  const notes = journal.slice(0, 3);

  return (
    <>
      {/* 01 — First impression */}
      <Hero />

      {/* 02 — The collection */}
      <section className={`${container} py-24 md:py-32`} aria-labelledby="collection-heading">
        <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:items-end">
          <Reveal>
            <p className="eyebrow text-stone-dark">The collection — {dreamersCollection?.line}</p>
            <h2 id="collection-heading" className="mt-4 font-display text-6xl uppercase leading-[0.9] md:text-8xl">
              Dreamer&apos;s
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="md:justify-self-end">
            <p className="max-w-lg text-lg leading-relaxed text-ink/80">{dreamersCollection?.description}</p>
            <Link href="/collections/dreamers" className="eyebrow mt-6 inline-block border-b border-ink pb-1">
              See the collection
            </Link>
          </Reveal>
        </div>
        <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-6 lg:grid-cols-4">
          {featured.map((p, i) => (
            <Reveal as="li" key={p.handle} delay={i * 0.06}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </ul>
        <div className="mt-14 flex justify-center">
          <Link href="/shop" className="eyebrow bg-ink px-8 py-4 text-bone transition-colors hover:bg-accent">
            Shop all
          </Link>
        </div>
      </section>

      {/* Campaign: the line that started it */}
      <section className="relative isolate overflow-hidden bg-ink text-bone" aria-labelledby="purpose-heading">
        <div className="relative aspect-[4/3] max-h-[92svh] w-full md:aspect-[16/9]">
          <Image
            src="/models/stairs-purpose-split.jpg"
            alt="Find Your Purpose Tee in Sand from the back and in Navy from the front, on concrete stairs"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
        </div>
        <div className={`${container} absolute inset-x-0 bottom-0 pb-10 md:pb-14`}>
          <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-bone/60">Find Your Purpose Tee</p>
              <h2
                id="purpose-heading"
                className="mt-3 max-w-3xl font-display text-[clamp(2.4rem,6vw,5.5rem)] uppercase leading-[0.9]"
              >
                Find your purpose or you wasting air.
              </h2>
            </div>
            <Link
              href="/shop/find-your-purpose-tee"
              className="eyebrow shrink-0 self-start bg-bone px-6 py-4 text-ink transition-colors hover:bg-accent hover:text-bone md:self-auto"
            >
              Shop the tee
            </Link>
          </Reveal>
        </div>
      </section>

      <Marquee />

      {/* 03 — The philosophy */}
      <section className="bg-ink text-bone" aria-labelledby="philosophy-heading">
        <div className={`${container} grid gap-14 py-24 md:grid-cols-2 md:py-36`}>
          <Reveal className="relative aspect-[4/3] overflow-hidden md:aspect-auto md:min-h-[560px]">
            <Image
              src="/models/library-window.jpg"
              alt="Model in a Composure tee sitting at a long desk by the library windows"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </Reveal>
          <div className="flex flex-col justify-center">
            <Reveal>
              <p className="eyebrow text-bone/50">The philosophy</p>
              <h2 id="philosophy-heading" className="mt-6 text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.1]">
                Composure is not the absence of chaos. It is the ability to remain connected to yourself within it.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-lg leading-relaxed text-bone/70">{shortStory[0]}</p>
              <Link
                href="/philosophy"
                className="eyebrow mt-10 inline-flex items-center gap-3 border-b border-bone/50 pb-1 hover:border-bone"
              >
                <Mark size={12} accent /> Read the story
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 04 — Behind the collection: one mark, many stories */}
      <section className={`${container} py-24 md:py-32`} aria-labelledby="mark-heading">
        <div className="grid gap-10 md:grid-cols-[auto_1fr] md:items-end md:gap-16">
          <Reveal>
            <Mark size={120} accent className="text-ink" />
          </Reveal>
          <Reveal delay={0.08}>
            <p className="eyebrow text-stone-dark">Behind the collection</p>
            <h2 id="mark-heading" className="mt-4 max-w-3xl text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.1]">
              One mark. Every story is told inside it.
            </h2>
            <p className="mt-5 max-w-xl leading-relaxed text-ink/75">
              Two triangles, the smaller following the larger. A ballerina, a player, a god, a crowded street — each
              graphic is drawn into the same frame.
            </p>
          </Reveal>
        </div>
        <ul className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stories.map((c, i) => (
            <Reveal as="li" key={c.handle} delay={i * 0.06}>
              <Link href={`/collections/${c.handle}`} className="group block">
                <div className="relative aspect-square overflow-hidden bg-bone-deep">
                  <Image
                    src={c.image.url}
                    alt={c.image.altText}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover transition-transform duration-[1.2s] ease-(--ease-calm) group-hover:scale-[1.04]"
                  />
                </div>
                <p className="eyebrow mt-4 text-stone-dark">{c.line}</p>
                <h3 className="mt-1 font-display text-2xl uppercase">{c.title}</h3>
              </Link>
            </Reveal>
          ))}
        </ul>

        <div className="mt-24 grid gap-10 border-t border-ink/10 pt-16 md:grid-cols-2 md:items-center">
          <Reveal className="relative aspect-[2/1] bg-bone-deep">
            <Image
              src="/brand/packaging-label.png"
              alt="Composure care label: size L, Dreamer's Collection, Not for everyone"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-contain p-8"
            />
          </Reveal>
          <Reveal delay={0.08}>
            <p className="eyebrow text-stone-dark">The details</p>
            <h3 className="mt-4 text-3xl font-light leading-tight">Not for everyone.</h3>
            <p className="mt-4 max-w-md leading-relaxed text-ink/75">
              Every piece carries the Dreamer&apos;s Collection label. The considered parts are the ones you only notice
              up close.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 05 — The people */}
      <section className="relative overflow-hidden bg-ink text-bone" aria-labelledby="people-heading">
        <div className="relative h-[82svh] min-h-[520px]">
          <Image
            src="/models/group-hall.jpg"
            alt="Five people in Composure tees in a concrete hall, each standing their own way"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" />
          <div className={`${container} relative flex h-full flex-col justify-end pb-12 md:pb-16`}>
            <Reveal>
              <p className="eyebrow text-bone/60">The people</p>
              <h2
                id="people-heading"
                className="mt-4 max-w-4xl font-display text-[clamp(2.6rem,7vw,6.5rem)] uppercase leading-[0.9]"
              >
                Different directions. One shared idea.
              </h2>
              <p className="mt-6 max-w-lg text-bone/75">
                Composure invites people with different backgrounds, ambitions and personalities to connect through a
                shared philosophy — without needing to look or think alike.
              </p>
              <Link href="/community" className="eyebrow mt-8 inline-block border-b border-bone/60 pb-1">
                Community
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Journal */}
      <section className={`${container} py-24 md:py-32`} aria-labelledby="journal-heading">
        <div className="flex items-end justify-between gap-6">
          <Reveal>
            <p className="eyebrow text-stone-dark">Journal</p>
            <h2 id="journal-heading" className="mt-4 font-display text-5xl uppercase md:text-7xl">
              Field Notes
            </h2>
          </Reveal>
          <Link href="/journal" className="eyebrow shrink-0 border-b border-ink pb-1">
            All entries
          </Link>
        </div>
        <ul className="mt-12 grid gap-10 md:grid-cols-3">
          {notes.map((entry, i) => (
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
                <h3 className="mt-2 text-xl font-medium">{entry.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{entry.excerpt}</p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Extensions */}
      <section className="bg-ink text-bone" aria-labelledby="extensions-heading">
        <div className={`${container} grid gap-12 py-20 md:grid-cols-2 md:items-center md:py-28`}>
          <Reveal className="relative aspect-[4/3] overflow-hidden">
            <Image
              src="/brand/keychains.jpg"
              alt="Composure keychains in red enamel and gold: the signature and the mark"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal delay={0.08}>
            <p className="eyebrow text-bone/50">Extensions</p>
            <h2 id="extensions-heading" className="mt-4 font-display text-5xl uppercase leading-[0.92] md:text-6xl">
              Beyond the wardrobe.
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-bone/70">
              The signature and the mark, in red enamel and gold. The first objects in the Composure world.
            </p>
            <Link
              href="/collections/extensions"
              className="eyebrow mt-8 inline-block border-b border-bone/60 pb-1 hover:border-bone"
            >
              Shop extensions
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 06 — Stay connected */}
      <section className="border-t border-ink/10 bg-bone-deep" aria-labelledby="connect-heading">
        <div className={`${container} grid gap-16 py-24 md:grid-cols-[1.3fr_1fr] md:py-32`}>
          <Manifesto lines={manifesto.slice(5)} />
          <div className="flex flex-col justify-end">
            <p className="eyebrow text-stone-dark">Stay connected</p>
            <h2 id="connect-heading" className="mt-4 text-3xl font-light leading-tight">
              First access to drops and meaningful updates. Never repetitive.
            </h2>
            <div className="mt-8">
              <NewsletterSignup />
            </div>
            <div className="mt-10 flex items-center gap-4 text-sm text-stone-dark">
              <span>{brand.line}</span>
              <Signature width={110} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
