"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";

interface ProductBounceCardProps {
  imageUrl: string;
  alt?: string;
  width?: number;
  height?: number;
  /** Responsive `sizes` hint for the optimised image. */
  sizes?: string;
  priority?: boolean;
  /** Loop the bounce while true (e.g. parent hovered). */
  active?: boolean;
  className?: string;
}

const bounce = {
  y: [0, -20, 0],
  rotateY: [0, 10, -10, 0],
};

/**
 * A floating product image with a soft ground shadow. It bounces once when it
 * scrolls into view, and keeps moving only while `active` — calm by default.
 */
export const ProductBounceCard: React.FC<ProductBounceCardProps> = ({
  imageUrl,
  alt = "Product image",
  width = 900,
  height = 1050,
  sizes = "(min-width: 1024px) 25vw, 50vw",
  priority = false,
  active = false,
  className = "h-64",
}) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const moving = !reduce && (active || inView);

  return (
    <div ref={ref} className="relative flex flex-col items-center justify-center pb-4" style={{ perspective: 800 }}>
      <motion.div
        key={active ? "loop" : "once"}
        animate={moving ? bounce : { y: 0, rotateY: 0 }}
        transition={{
          duration: 1.7,
          repeat: active && !reduce ? Infinity : 0,
          ease: "easeInOut",
        }}
        style={{ transformStyle: "preserve-3d" }}
      >
        <Image
          src={imageUrl}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          priority={priority}
          draggable={false}
          className={`${className} w-auto select-none object-contain`}
        />
      </motion.div>

      {/* Bottom shadow, breathing with the bounce */}
      <motion.div
        aria-hidden
        className="absolute bottom-0 h-6 w-40 rounded-full bg-black/20 blur-md"
        animate={moving ? { scaleX: [1, 0.8, 1], opacity: [1, 0.6, 1] } : { scaleX: 1, opacity: 1 }}
        transition={{ duration: 1.7, repeat: active && !reduce ? Infinity : 0, ease: "easeInOut" }}
      />
    </div>
  );
};
