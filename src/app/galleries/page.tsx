import { PageHero } from "@/components/PageHero";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata = { title: "Our Gallery | Zeta Moving" };

const tiles = Array.from({ length: 12 });

export default function GalleryPage() {
  return (
    <>
      <PageHero title="Our Gallery" subtitle="A look behind the scenes — our crew, trucks, and completed moves." breadcrumb={[{ label: "Gallery" }]} />
      <section className="section bg-white">
        <div className="container-x grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {tiles.map((_, i) => (
            <div key={i} className="aspect-square rounded-xl bg-gradient-to-br from-brand-orange/80 to-brand-navy shadow-md overflow-hidden hover:scale-[1.02] transition" />
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
