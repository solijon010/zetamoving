import { PageHero } from "@/components/PageHero";
import { CtaBanner } from "@/components/CtaBanner";
import { Icon } from "@/components/Icon";

export const metadata = { title: "Claims & Complaints | Zeta Moving" };

export default function Page() {
  return (
    <>
      <PageHero title="Claims & Complaints" subtitle="We stand behind our work. Here's how to file a claim or share a concern." breadcrumb={[{ label: "Claims & Complaints" }]} />
      <section className="section bg-white">
        <div className="container-x grid lg:grid-cols-2 gap-10">
          <div>
            <span className="eyebrow">How It Works</span>
            <h2 className="h-section mt-2">A simple, transparent process.</h2>
            <p className="mt-4 text-brand-gray">
              Even with the best crews, things occasionally don't go perfectly. If you experienced
              damage, loss, or a service issue, contact us within 9 months of your move date. Most
              claims are resolved within 30 days.
            </p>
            <ol className="mt-6 space-y-4">
              {[
                "Contact us within 9 months of your move",
                "Submit photos of any damaged items",
                "We review and respond within 3 business days",
                "Resolution within 30 days for most claims"
              ].map((s, i) => (
                <li key={s} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-orange text-white font-bold flex items-center justify-center shrink-0">{i + 1}</div>
                  <span className="pt-1">{s}</span>
                </li>
              ))}
            </ol>
          </div>

          <form className="bg-brand-grayLight rounded-2xl p-8 space-y-4 h-fit">
            <h3 className="text-2xl font-bold">File a claim</h3>
            <input className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white" placeholder="Full name" />
            <input className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white" placeholder="Email" type="email" />
            <input className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white" placeholder="Phone" type="tel" />
            <input className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white" placeholder="Move date" type="date" />
            <input className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white" placeholder="Job / invoice number" />
            <textarea rows={5} className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white" placeholder="Describe the issue in detail" />
            <button type="button" className="btn-orange w-full">Submit Claim</button>
            <p className="text-xs text-brand-gray flex items-start gap-1">
              <Icon name="shield" className="w-4 h-4 shrink-0 mt-0.5" />
              All claims handled per US DOT regulations. We typically reply within 3 business days.
            </p>
          </form>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
