import { Icon } from "./Icon";

const reasons = [
  { icon: "shield" as const, title: "Fully Licensed & Insured", desc: "US DOT #4027844 — protected moves with valuation coverage options." },
  { icon: "dollar" as const, title: "Transparent Pricing", desc: "No hidden fees. The quote you get is the price you pay." },
  { icon: "users" as const, title: "Trained Professionals", desc: "Background-checked crews trained in safe, efficient moving techniques." },
  { icon: "clock" as const, title: "On-Time Guarantee", desc: "We respect your schedule — arrival windows we actually keep." }
];

export function WhyUs() {
  return (
    <section className="section bg-white">
      <div className="container-x grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="eyebrow">Why Choose Us</span>
          <h2 className="h2 mt-2">The Movers Los Angeles Actually Trusts</h2>
          <p className="mt-4 body">
            Over a decade of moving experience in Southern California means we know
            every freeway, every building loading dock, and every shortcut that gets
            your stuff there safely and on time.
          </p>
          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            {reasons.map((r) => (
              <div key={r.title} className="flex gap-3">
                <div className="w-10 h-10 rounded-lg bg-brand-orange/10 text-brand-orange flex items-center justify-center shrink-0">
                  <Icon name={r.icon} className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-brand-navy">{r.title}</h4>
                  <p className="text-sm body mt-1">{r.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="aspect-square rounded-3xl bg-brand-mint p-8 flex items-center justify-center shadow-soft">
            <Icon name="truck" className="w-48 h-48 text-brand-navy/40" />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-soft p-5 flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
              <Icon name="check" className="w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-brand-navy">13,000+ Moves</div>
              <div className="text-xs body">Successfully Completed</div>
            </div>
          </div>
          <div className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-soft p-5 flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-orange-100 text-brand-orange flex items-center justify-center">
              <Icon name="star" className="w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-brand-navy">4.9 / 5 Rating</div>
              <div className="text-xs body">3,700+ Reviews</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
