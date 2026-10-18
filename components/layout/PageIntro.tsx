import { Reveal } from "@/components/editorial/Reveal";

/** Standard top-of-page heading for inner pages. Clears the fixed header. */
export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-[1600px] px-4 pb-12 pt-32 md:px-8 md:pb-16 md:pt-40">
      <Reveal>
        <p className="eyebrow text-stone-dark">{eyebrow}</p>
        <h1 className="mt-5 font-display text-[clamp(3rem,9vw,8rem)] uppercase leading-[0.88]">{title}</h1>
        {children && <div className="mt-8 max-w-2xl text-lg leading-relaxed text-ink/80">{children}</div>}
      </Reveal>
    </section>
  );
}

export const container = "mx-auto max-w-[1600px] px-4 md:px-8";
