import { PageHero } from "@/components/PageHero";
import { CtaBanner } from "@/components/CtaBanner";
import { Icon } from "@/components/Icon";

const reviews = [
  { name: "Jahn World", date: "Apr 2026", text: "Crew was professional from start to finish. Wrapped everything carefully, finished ahead of schedule. Quoted price was the final price." },
  { name: "Phillip Martin", date: "Apr 2026", text: "Outstanding service. The team treated my furniture like their own and made what could have been a stressful day feel completely manageable." },
  { name: "Sarah Chen", date: "Mar 2026", text: "Booked, packed, and moved within a week. Highly recommend for anyone in LA." },
  { name: "Marcus Rivera", date: "Mar 2026", text: "Long-distance move went perfectly. Constant communication, on-time delivery, zero damage." },
  { name: "Emily Park", date: "Feb 2026", text: "Moved a 2-bedroom from Hollywood to Pasadena. Two-man crew, super friendly, done in 4 hours." },
  { name: "Daniel Walker", date: "Feb 2026", text: "Used Zeta for our office relocation. They worked overnight so we wouldn't lose a business day. Highly professional." },
  { name: "Aisha Brown", date: "Jan 2026", text: "Great experience packing fragile heirlooms. Nothing broken, everything labeled, exactly as promised." },
  { name: "Tom Whitfield", date: "Jan 2026", text: "Piano moved up two flights of narrow stairs. They had the right equipment and made it look easy." }
];

export const metadata = { title: "Customer Reviews | Zeta Moving" };

export default function ReviewsPage() {
  return (
    <>
      <PageHero title="Customer Reviews" subtitle="Real feedback from real customers across LA and OC." breadcrumb={[{ label: "Reviews" }]} />
      <section className="py-12 bg-brand-grayLight">
        <div className="container-x text-center">
          <div className="inline-flex items-center gap-2 text-yellow-500">
            {Array.from({ length: 5 }).map((_, i) => <Icon key={i} name="star" className="w-7 h-7" />)}
          </div>
          <div className="text-4xl font-bold mt-2">4.9 / 5</div>
          <div className="text-brand-gray">Based on 3,700+ verified reviews</div>
        </div>
      </section>
      <section className="section bg-white">
        <div className="container-x grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <div key={r.name + r.date} className="card">
              <div className="flex gap-1 text-yellow-500 mb-3">
                {Array.from({ length: 5 }).map((_, i) => <Icon key={i} name="star" className="w-4 h-4" />)}
              </div>
              <p className="text-brand-gray mb-4 leading-relaxed">&ldquo;{r.text}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-orange flex items-center justify-center text-white font-bold">{r.name[0]}</div>
                <div>
                  <div className="font-semibold">{r.name}</div>
                  <div className="text-xs text-brand-gray">{r.date} · Verified</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
