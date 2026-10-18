import { cacheLife } from "next/cache";
import Link from "next/link";
import { Mark, Signature, Wordmark } from "@/components/brand/Brand";
import { NewsletterSignup } from "@/components/editorial/NewsletterSignup";
import { brand } from "@/lib/content/brand";

const columns = [
  {
    title: "Shop",
    links: [
      { href: "/shop", label: "All products" },
      { href: "/collections/dreamers", label: "Dreamer's Collection" },
      { href: "/collections/ballerina-chaos-line", label: "Ballerina Chaos Line" },
      { href: "/collections/ball-collection", label: "Ball Collection" },
      { href: "/collections/extensions", label: "Extensions" },
    ],
  },
  {
    title: "Composure",
    links: [
      { href: "/philosophy", label: "Philosophy" },
      { href: "/journal", label: "Journal" },
      { href: "/community", label: "Community" },
    ],
  },
  {
    title: "Support",
    links: [
      { href: "/size-guide", label: "Size guide" },
      { href: "/shipping-returns", label: "Shipping & returns" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-ink text-bone">
      <div className="mx-auto max-w-[1600px] px-4 pb-10 pt-20 md:px-8">
        <div className="grid gap-16 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="eyebrow text-bone/60">Stay connected</p>
            <p className="mt-4 max-w-md font-display text-4xl uppercase leading-[0.95] md:text-5xl">
              First access to drops. Nothing repetitive.
            </p>
            <div className="mt-8">
              <NewsletterSignup tone="dark" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="eyebrow text-bone/50">{col.title}</p>
                <ul className="mt-5 space-y-3 text-sm">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-bone/85 hover:text-bone">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-24 flex flex-col items-start justify-between gap-6 border-t border-bone/15 pt-8 md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Mark size={18} accent />
            <Wordmark className="text-base" />
            <span className="text-sm text-bone/60">{brand.line}</span>
            <Signature width={96} />
          </div>
          <p className="text-xs text-bone/50">
            © <Year /> Composure. Prices in EUR.
          </p>
        </div>
      </div>
    </footer>
  );
}

async function Year() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}
