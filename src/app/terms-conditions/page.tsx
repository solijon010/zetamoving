import { PageHero } from "@/components/PageHero";

export const metadata = { title: "Terms & Conditions | Zeta Moving" };

export default function Page() {
  return (
    <>
      <PageHero title="Terms & Conditions" breadcrumb={[{ label: "Terms" }]} />
      <section className="section bg-white">
        <div className="container-x max-w-3xl prose prose-slate">
          <p className="text-brand-gray">Last updated: April 2026</p>
          <h2 className="text-2xl font-bold mt-8 mb-3">1. Acceptance of Terms</h2>
          <p className="text-brand-gray">By booking a move with Zeta Moving, LLC ("we", "us", "Zeta Moving"), you agree to these Terms and Conditions. Please read them carefully.</p>
          <h2 className="text-2xl font-bold mt-8 mb-3">2. Services</h2>
          <p className="text-brand-gray">Zeta Moving provides residential and commercial moving, packing, unpacking, and related services. Quotes are estimates based on the information you provide.</p>
          <h2 className="text-2xl font-bold mt-8 mb-3">3. Pricing</h2>
          <p className="text-brand-gray">Local moves are billed hourly. Long-distance moves are billed as flat-rate or per-pound. Final invoices may include parking fees, stair charges, or other agreed-upon items.</p>
          <h2 className="text-2xl font-bold mt-8 mb-3">4. Liability</h2>
          <p className="text-brand-gray">Liability for loss or damage is governed by federal regulations and the valuation coverage option you select. See our Valuation Coverage page for details.</p>
          <h2 className="text-2xl font-bold mt-8 mb-3">5. Cancellation</h2>
          <p className="text-brand-gray">Cancellations 48+ hours in advance are free. Within 48 hours, a deposit may be retained.</p>
          <h2 className="text-2xl font-bold mt-8 mb-3">6. Contact</h2>
          <p className="text-brand-gray">Questions? Email zetamoving@gmail.com or call 1-(844)-584-0700.</p>
        </div>
      </section>
    </>
  );
}
