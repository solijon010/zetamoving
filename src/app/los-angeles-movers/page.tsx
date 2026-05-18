import { PageHero } from "@/components/PageHero";
import { CtaBanner } from "@/components/CtaBanner";
import { ServicesGrid } from "@/components/ServicesGrid";
import { Icon } from "@/components/Icon";

export const metadata = { title: "Los Angeles Movers | Zeta Moving" };

const areas = [
  "Hollywood","Beverly Hills","Santa Monica","Venice","Culver City","Downtown LA","Silver Lake","Echo Park","Los Feliz","Pasadena","Glendale","Burbank","West Hollywood","Brentwood","Westwood","Marina del Rey","Mid-City","Koreatown","Sherman Oaks","Studio City","Encino","Van Nuys"
];

export default function Page() {
  return (
    <>
      <PageHero title="Los Angeles Movers" subtitle="Professional moving services for every LA neighborhood." breadcrumb={[{ label: "Locations" }, { label: "Los Angeles" }]} />
      <section className="section bg-white">
        <div className="container-x grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="eyebrow">Local Experts</span>
            <h2 className="h-section mt-2">Movers who know Los Angeles.</h2>
            <p className="mt-4 text-brand-gray leading-relaxed">
              LA isn't one city — it's hundreds of neighborhoods, each with its own quirks. Narrow streets
              in Silver Lake, high-rises downtown, traffic patterns from Pasadena to the beach.
              Our drivers and movers have been navigating it all for years.
            </p>
            <ul className="mt-6 space-y-2">
              {["Same-day and short-notice service","Parking permits coordinated","High-rise COI provided","Stairs and walk-ups handled","Hourly and flat-rate options"].map((x) => (
                <li key={x} className="flex items-center gap-2"><Icon name="check" className="w-5 h-5 text-brand-orange" /> {x}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-xl mb-4">Neighborhoods We Serve</h3>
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
