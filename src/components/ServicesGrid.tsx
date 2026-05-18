import Link from "next/link";
import Image from "next/image";
import { services } from "@/data/site";

export function ServicesGrid() {
  return (
    <section className="section bg-white">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="h2">Full-Service Moving Solutions</h2>
          <p className="mt-4 body">From a single-room apartment to a 50,000 sq ft office.</p>
        </div>
        <div className="bg-brand-mint rounded-3xl p-6 md:p-10">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.slice(0, 4).map((s) => (
              <Link href={`/${s.slug}`} key={s.slug} className="block">
                <div className="h-24 flex items-start">
                  <Image src={s.img} alt={s.title} width={120} height={120} className="w-24 h-24 object-contain" />
                </div>
                <h3 className="mt-3 font-bold text-brand-navy text-base leading-snug">{s.title}</h3>
                <p className="mt-2 text-sm body">{s.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
