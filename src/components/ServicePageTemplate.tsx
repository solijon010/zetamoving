import Link from "next/link";
import Image from "next/image";
import { Icon } from "./Icon";
import { PageHero } from "./PageHero";
import { CtaBanner } from "./CtaBanner";
import { services } from "@/data/site";

type Props = {
  slug: string;
  title: string;
  subtitle: string;
  intro: string;
  features: { title: string; desc: string; icon: any }[];
  bullets: string[];
};

export function ServicePageTemplate({ slug, title, subtitle, intro, features, bullets }: Props) {
  const related = services.filter((s) => s.slug !== slug).slice(0, 4);
  return (
    <>
      <PageHero title={title} subtitle={subtitle} breadcrumb={[{ label: "Services" }, { label: title }]} />

      <section className="section bg-white">
        <div className="container-x grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-6">
            <span className="eyebrow">Overview</span>
            <h2 className="h2">{title} You Can Trust</h2>
            <p className="body text-lg">{intro}</p>

            <div className="grid sm:grid-cols-2 gap-3 mt-6">
              {bullets.map((b) => (
                <div key={b} className="flex items-start gap-2">
                  <div className="w-5 h-5 rounded-full bg-brand-orange/10 text-brand-orange flex items-center justify-center shrink-0 mt-0.5">
                    <Icon name="check" className="w-3 h-3" />
                  </div>
                  <span className="text-brand-navy text-sm">{b}</span>
                </div>
              ))}
            </div>
          </div>

          <aside className="bg-brand-mint rounded-2xl p-6 h-fit sticky top-32">
            <h3 className="font-bold text-xl mb-2">Ready to book?</h3>
            <p className="text-sm body mb-4">Get a free, no-obligation quote in minutes.</p>
            <Link href="/get-a-free-moving-quote" className="btn-orange w-full mb-3">Get Free Quote</Link>
            <a href="tel:+18445840700" className="btn-navy w-full">
              <Icon name="phone" className="w-4 h-4 mr-2" /> Call Us
            </a>
            <div className="border-t border-brand-navy/10 mt-6 pt-6">
              <h4 className="font-semibold text-sm mb-3">Why customers pick us:</h4>
              <ul className="space-y-2 text-sm body">
                <li className="flex gap-2"><Icon name="check" className="w-4 h-4 text-brand-orange" /> Licensed & Insured</li>
                <li className="flex gap-2"><Icon name="check" className="w-4 h-4 text-brand-orange" /> 4.9★ Rating</li>
                <li className="flex gap-2"><Icon name="check" className="w-4 h-4 text-brand-orange" /> Transparent Pricing</li>
                <li className="flex gap-2"><Icon name="check" className="w-4 h-4 text-brand-orange" /> Same-Day Availability</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="section bg-brand-grayLight">
        <div className="container-x">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="eyebrow">What&apos;s Included</span>
            <h2 className="h2 mt-2">Service Highlights</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div key={f.title} className="card">
                <div className="w-14 h-14 rounded-xl bg-brand-orange/10 text-brand-orange flex items-center justify-center mb-4">
                  <Icon name={f.icon} className="w-7 h-7" />
                </div>
                <h3 className="font-bold text-lg mb-2">{f.title}</h3>
                <p className="text-sm body">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="eyebrow">Explore More</span>
            <h2 className="h2 mt-2">Other Services</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((s) => (
              <Link key={s.slug} href={`/${s.slug}`} className="card">
                <div className="h-20 flex items-start">
                  <Image src={s.img} alt={s.title} width={80} height={80} className="w-20 h-20 object-contain" />
                </div>
                <h3 className="font-bold mt-2 text-brand-navy">{s.title}</h3>
                <p className="text-sm body mt-1">{s.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
