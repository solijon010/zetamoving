import Link from "next/link";
import Image from "next/image";
import { services } from "@/data/site";

export function BookYourMove() {
  const featured = services.slice(0, 4);
  return (
    <section className="section bg-white">
      <div className="container-x">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="h2">Book Your Move with the Best Los Angeles Moving Company</h2>
          <p className="mt-3 text-brand-gray">Reliable &amp; Professional Movers in Los Angeles at Your Service</p>
          <div className="mt-8">
            <Link href="/get-a-free-moving-quote" className="btn-orange-lg">Get Free Quote</Link>
          </div>
        </div>

        <div className="mt-20 text-center max-w-3xl mx-auto">
          <h2 className="h2">Effortless Relocation Services in Los Angeles</h2>
          <p className="mt-2 eyebrow">Full-Service Moving Company in Los Angeles</p>
          <p className="mt-4 text-brand-gray">
            Zeta Moving is proud to be a preferred moving partner across LA. From residential homes to large commercial spaces, our team delivers a smooth, careful relocation experience with services shaped to fit your situation.
          </p>
        </div>

        <div className="mt-12 bg-brand-mint rounded-3xl p-6 md:p-10">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((s) => (
              <div key={s.slug} className="relative">
                <Link href={`/${s.slug}`} className="absolute top-0 right-0 inline-flex items-center justify-center text-xs font-semibold text-brand-navy bg-white border border-brand-navy/20 rounded-full px-3 py-1.5 hover:bg-brand-orange hover:text-white hover:border-brand-orange transition">
                  Get Started
                </Link>
                <div className="h-24 flex items-start">
                  <Image src={s.img} alt={s.title} width={120} height={120} className="w-24 h-24 object-contain" />
                </div>
                <h3 className="mt-3 font-bold text-brand-navy text-base leading-snug">{s.title}</h3>
                <p className="mt-2 text-sm text-brand-gray leading-relaxed">{s.short}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
