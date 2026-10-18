import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { container, PageIntro } from "@/components/layout/PageIntro";
import { ProductCard } from "@/components/product/ProductCard";
import { catalogue, type ProductLayer, type ProductQuery, type ProductSort } from "@/lib/commerce";

export const metadata: Metadata = {
  title: "Shop",
  description: "Foundations, Expressions and Extensions — the full Composure range.",
};

const layers: { value: ProductLayer; label: string }[] = [
  { value: "foundations", label: "Foundations" },
  { value: "expressions", label: "Expressions" },
  { value: "extensions", label: "Extensions" },
];
const sorts: { value: ProductSort; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price, low to high" },
  { value: "price-desc", label: "Price, high to low" },
];

type Params = Record<string, string | undefined>;
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

function href(current: Params, patch: Params) {
  const next = new URLSearchParams();
  for (const [k, v] of Object.entries({ ...current, ...patch })) if (v) next.set(k, v);
  const qs = next.toString();
  return qs ? `/shop?${qs}` : "/shop";
}

function Chip({ active, href, children }: { active: boolean; href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-current={active ? "true" : undefined}
      className={`eyebrow whitespace-nowrap border px-3 py-2 transition-colors ${
        active ? "border-ink bg-ink text-bone" : "border-ink/20 hover:border-ink"
      }`}
    >
      {children}
    </Link>
  );
}

export default function ShopPage({ searchParams }: PageProps<"/shop">) {
  return (
    <>
      <PageIntro eyebrow="Shop" title="All pieces">
        Foundations to live in, expressions that carry an idea, and the first extensions of the Composure world.
      </PageIntro>
      <Suspense fallback={<GridSkeleton />}>
        <ShopResults searchParams={searchParams} />
      </Suspense>
    </>
  );
}

function GridSkeleton() {
  return (
    <div className={`${container} pb-28`}>
      <div className="h-56 border-y border-ink/10" />
      <ul className="mt-16 grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-6 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <li key={i} className="aspect-[4/5] animate-pulse bg-bone-deep" />
        ))}
      </ul>
    </div>
  );
}

async function ShopResults({ searchParams }: { searchParams: PageProps<"/shop">["searchParams"] }) {
  const sp = await searchParams;
  const current: Params = {
    layer: first(sp.layer),
    category: first(sp.category),
    size: first(sp.size),
    sort: first(sp.sort),
  };

  const all = await catalogue.getProducts();
  const categories = [...new Set(all.map((p) => p.category))];
  const sizes = ["XS", "S", "M", "L", "XL", "XXL", "One Size"].filter((s) =>
    all.some((p) => p.options.some((o) => o.values.includes(s))),
  );

  const query: ProductQuery = {
    layer: layers.some((l) => l.value === current.layer) ? (current.layer as ProductLayer) : undefined,
    category: current.category,
    size: current.size,
    sort: (current.sort as ProductSort) ?? "featured",
  };
  const products = await catalogue.getProducts(query);
  const filtered = Boolean(current.layer || current.category || current.size);

  return (
    <>
      <div className={`${container} pb-28`}>
        <div className="flex flex-col gap-5 border-y border-ink/10 py-5">
          <FilterRow label="Range">
            <Chip active={!current.layer} href={href(current, { layer: undefined })}>
              All
            </Chip>
            {layers.map((l) => (
              <Chip key={l.value} active={current.layer === l.value} href={href(current, { layer: l.value })}>
                {l.label}
              </Chip>
            ))}
          </FilterRow>
          <FilterRow label="Category">
            <Chip active={!current.category} href={href(current, { category: undefined })}>
              All
            </Chip>
            {categories.map((c) => (
              <Chip key={c} active={current.category === c} href={href(current, { category: c })}>
                {c}
              </Chip>
            ))}
          </FilterRow>
          <FilterRow label="Size">
            <Chip active={!current.size} href={href(current, { size: undefined })}>
              Any
            </Chip>
            {sizes.map((s) => (
              <Chip key={s} active={current.size === s} href={href(current, { size: s })}>
                {s}
              </Chip>
            ))}
          </FilterRow>
          <FilterRow label="Sort">
            {sorts.map((s) => (
              <Chip
                key={s.value}
                active={(current.sort ?? "featured") === s.value}
                href={href(current, { sort: s.value === "featured" ? undefined : s.value })}
              >
                {s.label}
              </Chip>
            ))}
          </FilterRow>
        </div>

        <div className="flex items-center justify-between py-6 text-sm text-stone-dark">
          <p aria-live="polite">
            {products.length} {products.length === 1 ? "piece" : "pieces"}
          </p>
          {filtered && (
            <Link href="/shop" scroll={false} className="underline underline-offset-4 hover:text-ink">
              Clear filters
            </Link>
          )}
        </div>

        {products.length === 0 ? (
          <p className="py-24 text-center text-lg">Nothing matches those filters yet.</p>
        ) : (
          <ul className="grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-6 lg:grid-cols-4">
            {products.map((p) => (
              <li key={p.handle}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}

function FilterRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4">
      <span className="eyebrow w-20 shrink-0 text-stone-dark">{label}</span>
      <div className="-my-1 flex gap-2 overflow-x-auto py-1 [scrollbar-width:none]">{children}</div>
    </div>
  );
}
