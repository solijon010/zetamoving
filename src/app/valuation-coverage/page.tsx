import { PageHero } from "@/components/PageHero";
import { CtaBanner } from "@/components/CtaBanner";
import { Icon } from "@/components/Icon";

export const metadata = { title: "Valuation Coverage | Zeta Moving" };

const plans = [
  { name: "Released Value", price: "Included", desc: "Free, standard protection — covers $0.60 per pound per item.", features: ["No additional cost","Federal minimum coverage","Per-pound basis","Best for low-value items"] },
  { name: "Full Value Protection", price: "Add-on", desc: "Full replacement value coverage based on declared value.", features: ["Item replacement or repair","Declared value coverage","Deductible options","Best for most household moves"], featured: true },
  { name: "Third-Party Insurance", price: "Optional", desc: "Independent moving insurance for high-value items.", features: ["Independent policy","Highest coverage limits","Best for art/antiques","Recommended for premium items"] }
];

export default function Page() {
  return (
    <>
      <PageHero title="Valuation Coverage" subtitle="Choose the level of protection that's right for your move." breadcrumb={[{ label: "Valuation Coverage" }]} />
      <section className="section bg-brand-grayLight">
        <div className="container-x grid md:grid-cols-3 gap-6">
          {plans.map((p) => (
            <div key={p.name} className={`card ${p.featured ? "ring-2 ring-brand-orange relative" : ""}`}>
              {p.featured && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-orange text-white text-xs font-bold px-3 py-1 rounded-full">Most Popular</div>}
              <h3 className="font-bold text-xl">{p.name}</h3>
              <div className="text-brand-orange font-semibold mt-1">{p.price}</div>
              <p className="text-sm text-brand-gray mt-3">{p.desc}</p>
              <ul className="space-y-2 mt-4">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm"><Icon name="check" className="w-4 h-4 text-brand-orange" /> {f}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
