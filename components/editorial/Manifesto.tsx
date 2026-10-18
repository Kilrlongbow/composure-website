"use client";

import { motion, useReducedMotion } from "framer-motion";
import { manifesto } from "@/lib/content/brand";

/** The manifesto, revealed line by line. Used sparingly. */
export function Manifesto({ lines = manifesto }: { lines?: string[] }) {
  const reduce = useReducedMotion();
  return (
    <div className="space-y-6 md:space-y-8">
      {lines.map((line, i) => {
        const short = line.length < 34;
        return (
          <motion.p
            key={line}
            initial={reduce ? false : { opacity: 0.12, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.9, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: i === 0 ? 0 : 0.05 }}
            className={
              short
                ? "font-display text-[clamp(2.4rem,6vw,5.5rem)] uppercase leading-[0.92]"
                : "max-w-3xl text-[clamp(1.25rem,2.4vw,2rem)] font-light leading-snug"
            }
          >
            {line}
          </motion.p>
        );
      })}
    </div>
  );
}
