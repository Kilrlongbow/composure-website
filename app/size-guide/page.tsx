import type { Metadata } from "next";
import { container, PageIntro } from "@/components/layout/PageIntro";
import { SizeTable } from "@/components/product/SizeTable";

export const metadata: Metadata = { title: "Size Guide" };

export default function SizeGuidePage() {
  return (
    <>
      <PageIntro eyebrow="Support" title="Size guide">
        Most Composure tops are cut relaxed with a dropped shoulder. Each product page explains its own fit.
      </PageIntro>
      <div className={`${container} grid gap-16 pb-28 md:grid-cols-[1.4fr_1fr]`}>
        <section aria-labelledby="tops">
          <h2 id="tops" className="eyebrow mb-6">
            Tops — hoodies, crewnecks, tees
          </h2>
          <SizeTable />
        </section>
        <section aria-labelledby="how" className="space-y-4 text-sm leading-relaxed text-ink/80">
          <h2 id="how" className="eyebrow mb-6 text-ink">
            How to measure
          </h2>
          <p>
            <strong className="font-medium text-ink">½ Chest:</strong> lay a garment you like flat and measure straight
            across, 2 cm below the armhole.
          </p>
          <p>
            <strong className="font-medium text-ink">Length:</strong> from the highest point of the shoulder to the hem.
          </p>
          <p>
            <strong className="font-medium text-ink">Sleeve:</strong> from the shoulder seam to the end of the cuff.
          </p>
          <p>Between sizes? Size up for a relaxed fit, down for a closer one.</p>
        </section>
      </div>
    </>
  );
}
