import { PageHero } from "@/components/PageHero";
import { CtaBanner } from "@/components/CtaBanner";
import { ServicesGrid } from "@/components/ServicesGrid";
import { Icon } from "@/components/Icon";

export const metadata = { title: "Orange County Movers | Zeta Moving" };

const areas = [
  "Anaheim","Santa Ana","Irvine","Huntington Beach","Newport Beach","Costa Mesa","Fullerton","Garden Grove","Orange","Tustin","Mission Viejo","Yorba Linda","Lake Forest","Laguna Niguel","San Clemente","Buena Park","Westminster","Fountain Valley"
];

export default function Page() {
  return (
    <>
      <PageHero title="Orange County Movers" subtitle="Trusted moving services across all of Orange County." breadcrumb={[{ label: "Locations" }, { label: "Orange County" }]} />
      <section className="section bg-white">
        <div className="container-x grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="eyebrow">OC Experts</span>
            <h2 className="h-section mt-2">From Anaheim to San Clemente.</h2>
            <p className="mt-4 text-brand-gray leading-relaxed">
              We've moved families and businesses across every OC city — beach houses,
              gated communities, and downtown high-rises alike. Our crews know the freeways,
              the HOA rules, and how to make it look easy.
            </p>
            <ul className="mt-6 space-y-2">
              {["Beach city moves","Gated community access","Senior community specialists","Corporate office moves","Same-day availability"].map((x) => (
                <li key={x} className="flex items-center gap-2"><Icon name="check" className="w-5 h-5 text-brand-orange" /> {x}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-xl mb-4">Cities We Serve</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {areas.map((a) => (
                <div key={a} className="px-3 py-2 bg-brand-grayLight rounded-lg text-sm flex items-center gap-2">
                  <Icon name="map" className="w-4 h-4 text-brand-orange" /> {a}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <ServicesGrid />
      <CtaBanner />
    </>
  );
}
