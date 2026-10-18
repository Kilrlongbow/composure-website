import Image from "next/image";

/**
 * The Composure mark: a large right triangle with a smaller one set just off
 * its diagonal. Traced from the woven label artwork.
 */
export function Mark({
  size = 24,
  className,
  title,
  accent = false,
}: {
  size?: number;
  className?: string;
  title?: string;
  /** Colour the smaller triangle in Composure red. */
  accent?: boolean;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <polygon points="0,0 100,0 0,100" fill="currentColor" />
      <polygon points="53,53 100,53 53,100" fill={accent ? "var(--color-accent)" : "currentColor"} />
    </svg>
  );
}

/** The serif wordmark, set as live text so it stays crisp at any size. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={`font-serif font-medium uppercase tracking-[0.42em] ${className ?? "text-lg"}`}>Composure</span>
  );
}

/**
 * The red script signature. Rendered from the brand artwork — the typeface it
 * was set in needs a commercial licence before launch (see README).
 */
export function Signature({
  width = 160,
  tone = "red",
  className,
}: {
  width?: number;
  tone?: "red" | "bone" | "ink";
  className?: string;
}) {
  const filter = tone === "bone" ? "brightness(0) invert(0.94)" : tone === "ink" ? "brightness(0)" : undefined;
  return (
    <Image
      src="/brand/signature-red.png"
      alt="Composure signature"
      width={width}
      height={Math.round(width * SIGNATURE_RATIO)}
      className={className}
      style={filter ? { filter } : undefined}
    />
  );
}

const SIGNATURE_RATIO = 675 / 1400;
