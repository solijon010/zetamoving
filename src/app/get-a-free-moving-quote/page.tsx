"use client";
import { useState } from "react";
import { PageHero } from "@/components/PageHero";
import { Icon } from "@/components/Icon";

export default function QuotePage() {
  const [step, setStep] = useState(1);
  const total = 4;
  const pct = (step / total) * 100;

  return (
    <>
      <PageHero
        title="Get A Free Moving Quote"
        subtitle="Tell us about your move — we'll respond with a custom quote in minutes."
        breadcrumb={[{ label: "Free Quote" }]}
      />
      <section className="section bg-brand-grayLight">
        <div className="container-x max-w-3xl">
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10">
            <div className="mb-6">
              <div className="flex justify-between text-xs text-brand-gray mb-2">
                <span>Step {step} of {total}</span>
                <span>{Math.round(pct)}% complete</span>
              </div>
              <div className="h-2 bg-brand-grayLight rounded-full overflow-hidden">
                <div className="h-full bg-brand-orange transition-all" style={{ width: `${pct}%` }} />
              </div>
            </div>

            {step === 1 && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">Where are you moving?</h2>
                <input className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-orange focus:outline-none" placeholder="Pickup address (street, city, zip)" />
                <input className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-orange focus:outline-none" placeholder="Destination address (street, city, zip)" />
                <div className="grid grid-cols-2 gap-3">
                  <select className="px-4 py-3 rounded-lg border border-gray-200">
                    <option>Apartment</option><option>House</option><option>Condo</option><option>Townhome</option><option>Storage</option><option>Office</option>
                  </select>
                  <select className="px-4 py-3 rounded-lg border border-gray-200">
                    <option>Studio</option><option>1 Bedroom</option><option>2 Bedrooms</option><option>3 Bedrooms</option><option>4 Bedrooms</option><option>5+ Bedrooms</option>
                  </select>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">What kind of move?</h2>
                <div className="grid grid-cols-2 gap-3">
                  <label className="border-2 border-gray-200 hover:border-brand-orange rounded-lg p-4 cursor-pointer flex items-center gap-3">
                    <input type="radio" name="type" defaultChecked />
                    <div>
                      <div className="font-semibold">Residential</div>
                      <div className="text-xs text-brand-gray">Home, apartment, condo</div>
                    </div>
                  </label>
                  <label className="border-2 border-gray-200 hover:border-brand-orange rounded-lg p-4 cursor-pointer flex items-center gap-3">
                    <input type="radio" name="type" />
                    <div>
                      <div className="font-semibold">Commercial</div>
                      <div className="text-xs text-brand-gray">Office, retail, warehouse</div>
                    </div>
                  </label>
                </div>
                <label className="block text-sm font-medium mt-4">Preferred moving date</label>
                <input type="date" className="w-full px-4 py-3 rounded-lg border border-gray-200" />
                <label className="block text-sm font-medium mt-2">Flexible?</label>
                <select className="w-full px-4 py-3 rounded-lg border border-gray-200">
                  <option>Exact date</option><option>+/- 2 days</option><option>+/- 1 week</option><option>Flexible</option>
                </select>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">Add-on services?</h2>
                <div className="space-y-2">
                  {["Full packing service","Partial packing (kitchen, fragiles)","Unpacking service","Piano moving","Storage in-transit","Junk removal","Valuation coverage"].map((s) => (
                    <label key={s} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:border-brand-orange cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 accent-brand-orange" />
                      <span>{s}</span>
                    </label>
                  ))}
                </div>
                <textarea rows={3} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-orange focus:outline-none" placeholder="Anything else we should know? (stairs, parking, special items...)" />
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">How can we reach you?</h2>
                <input className="w-full px-4 py-3 rounded-lg border border-gray-200" placeholder="Full name" />
                <input className="w-full px-4 py-3 rounded-lg border border-gray-200" placeholder="Email" type="email" />
                <input className="w-full px-4 py-3 rounded-lg border border-gray-200" placeholder="Phone number" type="tel" />
                <select className="w-full px-4 py-3 rounded-lg border border-gray-200">
                  <option>How did you hear about us?</option>
                  <option>Google search</option><option>Yelp</option><option>Friend referral</option><option>Social media</option><option>Other</option>
                </select>
                <label className="flex items-start gap-2 text-sm text-brand-gray">
                  <input type="checkbox" className="mt-1 accent-brand-orange" defaultChecked />
                  <span>Yes, I'd like to receive SMS updates about my quote and move.</span>
                </label>
              </div>
            )}

            <div className="flex justify-between mt-8 pt-6 border-t border-gray-100">
              <button onClick={() => setStep(Math.max(1, step - 1))} disabled={step === 1} className="btn bg-brand-grayLight text-brand-navy disabled:opacity-30">Back</button>
              {step < total ? (
                <button onClick={() => setStep(step + 1)} className="btn-orange">Continue <Icon name="arrow-right" className="w-4 h-4 ml-2" /></button>
              ) : (
                <button className="btn-orange">Submit Quote Request</button>
              )}
            </div>
          </div>

          <div className="mt-6 text-center text-sm text-brand-gray">
            Prefer to talk? Call us at <a href="tel:+18445840700" className="text-brand-orange font-semibold">1-(844)-584-0700</a>
          </div>
        </div>
      </section>
    </>
  );
}
