"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, useSyncExternalStore } from "react";
import { Mark, Signature } from "@/components/brand/Brand";

const NoiseSculpture = dynamic(() => import("./NoiseSculpture"), {
  ssr: false,
  loading: () => <SculptureFallback />,
});

function SculptureFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center text-bone/80">
      <Mark size={220} accent />
    </div>
  );
}

const subscribeResize = (cb: () => void) => {
  window.addEventListener("resize", cb);
  return () => window.removeEventListener("resize", cb);
};
const useIsSmall = () =>
  useSyncExternalStore(
    subscribeResize,
    () => window.innerWidth < 768,
    () => false,
  );

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion() ?? false;
  const small = useIsSmall();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoOpacity = useTransform(scrollYProgress, [0, 0.6], [0.5, 0.75]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -80]);
  const sculptureScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 0.82]);

  return (
    <section ref={ref} className="relative isolate h-[100svh] min-h-[640px] overflow-hidden bg-ink text-bone">
      {/* Campaign image: the model in the noise, beside the mark */}
      <motion.div className="absolute inset-y-0 right-0 -z-10 w-full md:w-[42%]" style={{ opacity: photoOpacity }}>
        <Image
          src="/models/stairs-sand.jpg"
          alt=""
          fill
          priority
          sizes="(min-width: 768px) 42vw, 100vw"
          className="object-cover object-[50%_35%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
      </motion.div>

      <motion.div
        className="absolute inset-x-0 top-14 h-[56%] md:inset-auto md:bottom-[30%] md:left-[30%] md:right-[36%] md:top-16 md:h-auto"
        style={{ scale: sculptureScale }}
      >
        {/* On phones it animates but doesn't capture touch, so the page still scrolls. */}
        <NoiseSculpture still={reduce} interactive={!small} />
      </motion.div>

      <motion.div
        style={{ y: textY }}
        className="pointer-events-none relative mx-auto flex h-full max-w-[1600px] flex-col justify-end px-4 pb-10 md:px-8 md:pb-14"
      >
        <p className="eyebrow mb-6 flex items-center gap-4 text-bone/60">
          Dreamer&apos;s Collection — Not for everyone
        </p>
        <h1 className="font-display text-[clamp(3.6rem,13vw,12.5rem)] uppercase leading-[0.86] tracking-[-0.01em]">
          Stay yourself
          <br />
          <span className="text-bone/90">in the noise.</span>
        </h1>
        {/* Signed, the way the back prints are */}
        <Signature width={200} className="-mt-8 ml-[38vw] w-[34vw] max-w-[220px] md:-mt-14 md:ml-[30vw]" />
        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-base leading-relaxed text-bone/75">
            Considered clothing for the journey between who you have been and who you are becoming.
          </p>
          <div className="pointer-events-auto flex flex-wrap gap-3">
            <Link
              href="/collections/dreamers"
              className="eyebrow bg-bone px-6 py-4 text-ink transition-colors hover:bg-accent hover:text-bone"
            >
              Explore the collection
            </Link>
            <Link href="/shop" className="eyebrow border border-bone/40 px-6 py-4 transition-colors hover:border-bone">
              Shop all
            </Link>
          </div>
        </div>
      </motion.div>

      <p className="eyebrow pointer-events-none absolute right-4 top-24 hidden text-bone/40 md:right-8 md:block">
        Drag to turn it. The noise moves; the mark holds.
      </p>
    </section>
  );
}
