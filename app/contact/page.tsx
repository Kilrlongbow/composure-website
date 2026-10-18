import type { Metadata } from "next";
import { container, PageIntro } from "@/components/layout/PageIntro";

export const metadata: Metadata = { title: "Contact" };

// Placeholder addresses — replace with the brand's real inboxes before launch.
const contacts = [
  { label: "Orders & support", value: "support@composure.example" },
  { label: "Collaborations & People in Composure", value: "community@composure.example" },
  { label: "Press", value: "press@composure.example" },
];

export default function ContactPage() {
  return (
    <>
      <PageIntro eyebrow="Support" title="Contact">
        We reply within two working days. For order questions, include your order number.
      </PageIntro>
      <ul className={`${container} grid gap-10 pb-28 md:grid-cols-3`}>
        {contacts.map((c) => (
          <li key={c.label} className="border-t border-ink/15 pt-6">
            <p className="eyebrow text-stone-dark">{c.label}</p>
            <a href={`mailto:${c.value}`} className="mt-3 block text-lg underline-offset-4 hover:underline">
              {c.value}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
