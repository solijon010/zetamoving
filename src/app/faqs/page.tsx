"use client";
import { useState } from "react";
import { PageHero } from "@/components/PageHero";
import { CtaBanner } from "@/components/CtaBanner";
import { Icon } from "@/components/Icon";

const faqs = [
  { q: "How do I get a moving quote?", a: "You can request a free quote online through our quote form, or call us at 1-(844)-584-0700. We typically respond within minutes during business hours." },
  { q: "Are you licensed and insured?", a: "Yes. Zeta Moving is fully licensed (US DOT #4027844) and insured. We carry general liability and cargo coverage, with full-value protection available on request." },
  { q: "How is the price calculated?", a: "Local moves are usually charged hourly based on crew size and time on site. Long-distance moves are quoted as a flat rate based on weight, distance, and services chosen." },
  { q: "Do you offer packing services?", a: "Yes. We offer full-service packing, partial packing (just the kitchen, fragiles, etc.), and unpacking on the destination end." },
  { q: "What if my move date changes?", a: "Reach out as soon as possible — we can usually accommodate date changes with a few days' notice depending on availability." },
  { q: "Do you move pianos and specialty items?", a: "Yes. We have piano-trained movers and the right equipment (boards, dollies, padding) for uprights, grands, safes, and other heavy or fragile items." },
  { q: "Can you provide a Certificate of Insurance (COI)?", a: "Absolutely. Many high-rises and commercial buildings require a COI. Send us your building's requirements and we'll handle it." },
  { q: "What's your cancellation policy?", a: "Cancellations made 48+ hours in advance are free. Within 48 hours, a small deposit may be retained — contact us for details." },
  { q: "Do you offer storage?", a: "Yes, through partner facilities. We can also arrange storage in-transit on long-distance moves." },
  { q: "What forms of payment do you accept?", a: "We accept all major credit cards, debit cards, cash, and Zelle. Payment is due on completion of the move." }
];

export default function FaqsPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <>
      <PageHero title="Frequently Asked Questions" subtitle="Answers to the questions we get most often." breadcrumb={[{ label: "FAQs" }]} />
      <section className="section bg-brand-grayLight">
        <div className="container-x max-w-3xl">
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <div key={i} className="bg-white rounded-xl shadow-sm overflow-hidden">
                <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left font-semibold text-brand-navy hover:bg-brand-grayLight transition">
                  {f.q}
                  <Icon name="chevron" className={`w-5 h-5 transition ${open === i ? "rotate-180" : ""}`} />
                </button>
                {open === i && <div className="px-5 pb-5 text-brand-gray">{f.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
