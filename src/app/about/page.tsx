import { PageHero } from "@/components/PageHero";
import { CtaBanner } from "@/components/CtaBanner";
import { WhyUs } from "@/components/WhyUs";
import { Testimonials } from "@/components/Testimonials";

export const metadata = { title: "About Us | Zeta Moving" };

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Zeta Moving" subtitle="A Los Angeles moving company built on trust, transparency, and care." breadcrumb={[{ label: "About" }]} />
      <section className="section bg-white">
        <div className="container-x grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="eyebrow">Our Story</span>
            <h2 className="h-section mt-2">Movers who actually care.</h2>
            <p className="mt-4 text-brand-gray leading-relaxed">
              Zeta Moving was founded with a simple goal: make moving in Los Angeles less stressful.
              For over a decade we've packed, lifted, and driven across Southern California — building a
              reputation one happy customer at a time.
            </p>
            <p className="mt-4 text-brand-gray leading-relaxed">
              Today we're one of the most trusted moving companies in LA and Orange County, with 13,000+
              moves completed and a 4.9-star average rating from over 3,700 customers.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-6">
              <div><div className="text-3xl font-bold text-brand-orange">13k+</div><div className="text-sm text-brand-gray">Moves Done</div></div>
              <div><div className="text-3xl font-bold text-brand-orange">10+</div><div className="text-sm text-brand-gray">Years Experience</div></div>
              <div><div className="text-3xl font-bold text-brand-orange">4.9★</div><div className="text-sm text-brand-gray">Avg Rating</div></div>
            </div>
          </div>
          <div className="aspect-square bg-gradient-to-br from-brand-orange to-brand-orangeDark rounded-3xl shadow-2xl" />
        </div>
      </section>
      <WhyUs />
      <Testimonials />
      <CtaBanner />
    </>
  );
}
