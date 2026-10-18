import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { container } from "@/components/layout/PageIntro";
import { ProductCard } from "@/components/product/ProductCard";
import { catalogue } from "@/lib/commerce";

export const metadata: Metadata = { title: "Search", robots: { index: false } };

const suggestions = ["Hoodie", "Ballerina", "Apollo", "Burgundy", "Keychain"];

export default function SearchPage({ searchParams }: PageProps<"/search">) {
  return (
    <div className={`${container} pb-28 pt-32 md:pt-40`}>
      <Suspense fallback={<SearchForm q="" />}>
        <SearchResults searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

function SearchForm({ q }: { q: string }) {
  return (
    <form action="/search" role="search" className="flex items-end gap-4 border-b border-ink pb-3">
      <label htmlFor="q" className="sr-only">
        Search products
      </label>
      <input
        id="q"
        name="q"
        type="search"
        defaultValue={q}
        placeholder="Search"
        autoFocus
        className="min-w-0 flex-1 bg-transparent font-display text-[clamp(2.5rem,7vw,6rem)] uppercase leading-none outline-none placeholder:text-ink/25"
      />
      <button type="submit" className="eyebrow pb-2">
        Search
      </button>
    </form>
  );
}

async function SearchResults({ searchParams }: { searchParams: PageProps<"/search">["searchParams"] }) {
  const raw = (await searchParams).q;
  const q = (Array.isArray(raw) ? raw[0] : raw)?.trim() ?? "";
  const results = q ? await catalogue.getProducts({ query: q }) : [];

  return (
    <>
      <SearchForm key={q} q={q} />
      {!q ? (
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <span className="eyebrow text-stone-dark">Try</span>
          {suggestions.map((s) => (
            <Link
              key={s}
              href={`/search?q=${encodeURIComponent(s)}`}
              className="eyebrow border border-ink/20 px-3 py-2 hover:border-ink"
            >
              {s}
            </Link>
          ))}
        </div>
      ) : (
        <>
          <p className="mt-8 text-sm text-stone-dark" aria-live="polite">
            {results.length} {results.length === 1 ? "result" : "results"} for “{q}”
          </p>
          {results.length === 0 ? (
            <p className="py-20 text-lg">
              Nothing yet.{" "}
              <Link href="/shop" className="underline underline-offset-4">
                Browse everything
              </Link>
              .
            </p>
          ) : (
            <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-6 lg:grid-cols-4">
              {results.map((p) => (
                <li key={p.handle}>
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </>
  );
}
