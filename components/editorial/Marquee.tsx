import { Mark } from "@/components/brand/Brand";
import { marqueeLines } from "@/lib/content/brand";

/** A slow ticker of brand lines. Paused for reduced motion via global CSS. */
export function Marquee({ tone = "ink" }: { tone?: "ink" | "bone" }) {
  const items = [...marqueeLines, ...marqueeLines];
  return (
    <div
      className={`overflow-hidden border-y py-5 ${
        tone === "ink" ? "border-bone/10 bg-ink text-bone" : "border-ink/10 bg-bone text-ink"
      }`}
      aria-label={marqueeLines.join(" ")}
      role="marquee"
    >
      <div className="flex w-max animate-marquee items-center gap-10 hover:[animation-play-state:paused]" aria-hidden>
        {items.map((line, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-2xl uppercase tracking-wide md:text-3xl">
            {line}
            <Mark size={18} className="opacity-50" />
          </span>
        ))}
      </div>
    </div>
  );
}
