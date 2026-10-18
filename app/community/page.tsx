import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { NewsletterSignup } from "@/components/editorial/NewsletterSignup";
import { Reveal } from "@/components/editorial/Reveal";
import { container, PageIntro } from "@/components/layout/PageIntro";

export const metadata: Metadata = {
  title: "Community",
  description: "People connected by a shared philosophy — collaborators, creatives and customers.",
};

const showcase = [
  {
    src: "/models/group-hall-front.jpg",
    alt: "Five people in Composure tees in a concrete hall, one seated, the others standing apart",
    span: "md:col-span-2",
    caption: "Own direction.",
  },
  {
    src: "/models/library-purpose-back.jpg",
    alt: "Model in the Sand Find Your Purpose Tee in a library, back print visible",
    span: "md:row-span-2",
    caption: "The work before anyone sees it.",
  },
  {
    src: "/models/gym-black-bar.jpg",
    alt: "Model in the Black Essential Tee in a gym, hands on a barbell",
    span: "",
    caption: "Discipline.",
  },
  {
    src: "/models/rooftop-layered.jpg",
    alt: "Model in a layered Composure tee on a rooftop at sunset",
    span: "",
    caption: "Still in motion.",
  },
];

const ways = [
  {
    title: "People in Composure",
    body: "We profile people working towards something of their own — artists, makers, athletes, students, builders. Tell us what you are working on.",
  },
  {
    title: "Collaborate",
    body: "Photographers, designers, musicians and writers who want to interpret the Composure idea in their own medium.",
  },
  {
    title: "Gatherings",
    body: "Launch evenings, studio days and small events, starting with our first drop. Members of the list hear first.",
  },
];

export default function CommunityPage() {
  return (
    <>
      <PageIntro eyebrow="Community" title="Shared idea, own direction">
        Composure is for people connected by a philosophy, not a uniform. This is where their stories, projects and
        gatherings will live.
      </PageIntro>

      <section
        className={`${container} grid auto-rows-[18rem] gap-4 md:grid-cols-3 md:auto-rows-[22rem]`}
        aria-label="Showcase"
      >
        {showcase.map((s, i) => (
          <Reveal key={s.src} delay={i * 0.06} className={`group relative overflow-hidden bg-ink ${s.span}`}>
            <Image src={s.src} alt={s.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            <p className="eyebrow absolute bottom-4 left-4 text-bone drop-shadow">{s.caption}</p>
          </Reveal>
        ))}
      </section>

      <section className={`${container} grid gap-px py-24 md:grid-cols-3`}>
        {ways.map((w, i) => (
          <Reveal key={w.title} delay={i * 0.08} className="border-t border-ink/15 pt-6 md:pr-10">
            <h2 className="text-2xl font-medium">{w.title}</h2>
            <p className="mt-4 leading-relaxed text-ink/75">{w.body}</p>
          </Reveal>
        ))}
      </section>

      <section className="bg-ink text-bone">
        <div className={`${container} grid gap-12 py-24 md:grid-cols-2 md:py-32`}>
          <div>
            <p className="eyebrow text-bone/50">Join the list</p>
            <h2 className="mt-4 font-display text-5xl uppercase leading-[0.92] md:text-6xl">
              Be there before the noise.
            </h2>
          </div>
          <div className="flex flex-col justify-end gap-8">
            <NewsletterSignup tone="dark" />
            <p className="text-sm text-bone/60">
              Want to be featured or collaborate?{" "}
              <Link href="/contact" className="underline underline-offset-4 hover:text-bone">
                Get in touch
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
