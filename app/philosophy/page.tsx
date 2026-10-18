import type { Metadata } from "next";
import Image from "next/image";
import { Mark } from "@/components/brand/Brand";
import { Manifesto } from "@/components/editorial/Manifesto";
import { Reveal } from "@/components/editorial/Reveal";
import { container } from "@/components/layout/PageIntro";
import { brand, isIsNot, masterStory, observations, principles, shortStory } from "@/lib/content/brand";

export const metadata: Metadata = {
  title: "The Philosophy",
  description: shortStory[0],
};

export default function PhilosophyPage() {
  return (
    <>
      <section className={`${container} pb-20 pt-32 md:pt-44`}>
        <Reveal>
          <p className="eyebrow text-stone-dark">The philosophy</p>
          <h1 className="mt-6 max-w-6xl font-display text-[clamp(3.2rem,10vw,9.5rem)] uppercase leading-[0.86]">
            {brand.line}
          </h1>
        </Reveal>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {shortStory.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className="leading-relaxed text-ink/80">{p}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="relative h-[70svh] min-h-[440px] overflow-hidden bg-ink">
        <Image
          src="/models/rooftop-purpose-wide.jpg"
          alt="Model on a rooftop at golden hour, looking out over the city, Find Your Purpose print on the back"
          fill
          sizes="100vw"
          className="object-cover object-[50%_40%]"
        />
      </div>

      {/* The master story */}
      <article className={`${container} grid gap-12 py-24 md:grid-cols-[1fr_1.6fr] md:py-36`}>
        <div className="md:sticky md:top-28 md:self-start">
          <p className="eyebrow text-stone-dark">The story</p>
          <Mark size={56} className="mt-8 text-accent" />
        </div>
        <div className="space-y-16">
          {masterStory.map((section, i) => (
            <Reveal key={i}>
              {section.lead && (
                <h2 className="text-[clamp(1.8rem,3.4vw,3rem)] font-light leading-tight">{section.lead}</h2>
              )}
              <div className="prose-composure max-w-2xl text-lg text-ink/80">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>
          ))}
          <p className="font-display text-4xl uppercase">
            Composure.
            <br />
            {brand.line}
          </p>
        </div>
      </article>

      {/* Principles */}
      <section className="bg-ink text-bone" aria-labelledby="principles-heading">
        <div className={`${container} py-24 md:py-32`}>
          <p className="eyebrow text-bone/50">What Composure stands for</p>
          <h2 id="principles-heading" className="mt-4 font-display text-5xl uppercase md:text-7xl">
            Five principles
          </h2>
          <ol className="mt-14 divide-y divide-bone/15 border-y border-bone/15">
            {principles.map((p) => (
              <Reveal as="li" key={p.number} className="grid gap-4 py-8 md:grid-cols-[6rem_1fr_1.4fr] md:gap-10">
                <span className="eyebrow text-bone/50">{p.number}</span>
                <h3 className="text-2xl font-medium">{p.title}</h3>
                <p className="leading-relaxed text-bone/75">{p.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Is / is not */}
      <section className={`${container} py-24 md:py-32`} aria-labelledby="isnot-heading">
        <h2 id="isnot-heading" className="font-display text-5xl uppercase md:text-6xl">
          What it is — and is not
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/80">
          Composure uses philosophy to give its fashion meaning. It does not use fashion merely to print philosophy onto
          clothing.
        </p>
        <div className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[34rem] text-left">
            <thead>
              <tr className="border-b border-ink">
                <th scope="col" className="eyebrow py-4 pr-6">
                  Composure is
                </th>
                <th scope="col" className="eyebrow py-4 text-stone-dark">
                  Composure is not
                </th>
              </tr>
            </thead>
            <tbody>
              {isIsNot.map(([is, not]) => (
                <tr key={is} className="border-b border-ink/10">
                  <td className="py-5 pr-6 text-lg">{is}</td>
                  <td className="py-5 text-lg text-stone-dark line-through decoration-stone/60">{not}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Manifesto */}
      <section className="border-t border-ink/10 bg-bone-deep" aria-labelledby="manifesto-heading">
        <div className={`${container} py-24 md:py-36`}>
          <h2 id="manifesto-heading" className="eyebrow mb-14 text-stone-dark">
            The manifesto
          </h2>
          <Manifesto />
          <p className="eyebrow mt-16 text-stone-dark">Composure. {brand.line}</p>
        </div>
      </section>

      <section className={`${container} grid gap-6 py-20 md:grid-cols-3`} aria-label="Observations">
        {observations.map((o) => (
          <Reveal key={o}>
            <blockquote className="border-l border-accent pl-5 text-xl font-light leading-snug">{o}</blockquote>
          </Reveal>
        ))}
      </section>
    </>
  );
}
