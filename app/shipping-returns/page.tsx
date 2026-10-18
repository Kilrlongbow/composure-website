import type { Metadata } from "next";
import { container, PageIntro } from "@/components/layout/PageIntro";

export const metadata: Metadata = { title: "Shipping & Returns" };

// Placeholder policy. Final terms are set alongside Shopify shipping and returns in Phase 3.
const sections = [
  {
    title: "Delivery",
    items: [
      "EU standard delivery: 2–5 working days, €6. Free over €150.",
      "UK and rest of world: 4–10 working days, calculated at checkout. Duties may apply outside the EU.",
      "Orders placed before 13:00 CET on working days are dispatched the same day.",
    ],
  },
  {
    title: "Returns",
    items: [
      "Return unworn pieces with tags attached within 30 days of delivery.",
      "EU returns are free. Refunds are issued to the original payment method within 5 working days of receipt.",
      "Exchanges for a different size are subject to availability.",
    ],
  },
  {
    title: "Packaging",
    items: ["Recycled, recyclable packaging. No plastic mailers. Every order includes a printed Field Note."],
  },
];

export default function ShippingReturnsPage() {
  return (
    <>
      <PageIntro eyebrow="Support" title="Shipping & returns" />
      <div className={`${container} grid gap-14 pb-28 md:grid-cols-3`}>
        {sections.map((s) => (
          <section key={s.title} className="border-t border-ink/15 pt-6">
            <h2 className="text-2xl font-medium">{s.title}</h2>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink/80">
              {s.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
