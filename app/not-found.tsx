import Link from "next/link";
import { Mark } from "@/components/brand/Brand";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[80svh] max-w-xl flex-col items-center justify-center px-4 pt-24 text-center">
      <Mark size={64} className="text-stone" />
      <h1 className="mt-8 font-display text-6xl uppercase">Lost the thread</h1>
      <p className="mt-4 text-ink/75">
        Changing direction does not mean losing your way. This page doesn&apos;t exist, though.
      </p>
      <Link href="/" className="eyebrow mt-10 bg-ink px-8 py-4 text-bone hover:bg-accent">
        Back to Composure
      </Link>
    </div>
  );
}
