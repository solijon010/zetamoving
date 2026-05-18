import { PageHero } from "@/components/PageHero";
import { Icon } from "@/components/Icon";
import { site } from "@/data/site";

export const metadata = { title: "Contact Us | Zeta Moving" };

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact Us" subtitle="We're here to help. Reach out anytime — we respond fast." breadcrumb={[{ label: "Contact" }]} />
      <section className="section bg-brand-grayLight">
        <div className="container-x grid lg:grid-cols-2 gap-10">
          <div>
            <span className="eyebrow">Get In Touch</span>
            <h2 className="h-section mt-2">Let's plan your move</h2>
            <p className="mt-4 text-brand-gray">
              Call, email, or send a message — our team replies within minutes during business hours.
            </p>
            <div className="mt-8 space-y-4">
              <a href={`tel:${site.phoneRaw}`} className="card flex items-center gap-4 hover:border-brand-orange">
                <div className="w-12 h-12 rounded-full bg-brand-orange/10 text-brand-orange flex items-center justify-center"><Icon name="phone" className="w-6 h-6" /></div>
                <div>
                  <div className="text-sm text-brand-gray">Call us</div>
                  <div className="font-bold text-lg">{site.phone}</div>
                </div>
              </a>
              <a href={`mailto:${site.email}`} className="card flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-orange/10 text-brand-orange flex items-center justify-center"><Icon name="mail" className="w-6 h-6" /></div>
                <div>
                  <div className="text-sm text-brand-gray">Email us</div>
                  <div className="font-bold text-lg">{site.email}</div>
                </div>
              </a>
              <div className="card flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-orange/10 text-brand-orange flex items-center justify-center"><Icon name="map" className="w-6 h-6" /></div>
                <div>
                  <div className="text-sm text-brand-gray">Service area</div>
                  <div className="font-bold text-lg">Los Angeles & Orange County, CA</div>
                </div>
              </div>
              <div className="card flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-orange/10 text-brand-orange flex items-center justify-center"><Icon name="clock" className="w-6 h-6" /></div>
                <div>
                  <div className="text-sm text-brand-gray">Hours</div>
                  <div className="font-bold text-lg">Mon–Sun · 7am – 9pm</div>
                </div>
              </div>
            </div>
          </div>

          <form className="bg-white rounded-2xl shadow-xl p-8 space-y-4 h-fit">
            <h3 className="text-2xl font-bold">Send us a message</h3>
            <div className="grid grid-cols-2 gap-3">
              <input className="px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-orange focus:outline-none" placeholder="First name" />
              <input className="px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-orange focus:outline-none" placeholder="Last name" />
            </div>
            <input className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-orange focus:outline-none" placeholder="Email" type="email" />
            <input className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-orange focus:outline-none" placeholder="Phone" type="tel" />
            <select className="w-full px-4 py-3 rounded-lg border border-gray-200">
              <option>Subject</option><option>Get a quote</option><option>Existing booking</option><option>Claims & complaints</option><option>Other</option>
            </select>
            <textarea rows={5} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-orange focus:outline-none" placeholder="Your message" />
            <button type="button" className="btn-orange w-full">Send Message</button>
          </form>
        </div>
      </section>
    </>
  );
}
