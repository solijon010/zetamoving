import { PageHero } from "@/components/PageHero";

export const metadata = { title: "Privacy Policy | Zeta Moving" };

export default function Page() {
  return (
    <>
      <PageHero title="Privacy Policy" breadcrumb={[{ label: "Privacy" }]} />
      <section className="section bg-white">
        <div className="container-x max-w-3xl">
          <p className="text-brand-gray">Last updated: April 2026</p>
          <h2 className="text-2xl font-bold mt-8 mb-3">1. Information We Collect</h2>
          <p className="text-brand-gray">We collect information you provide when requesting a quote or booking a move, including name, contact info, addresses, and move details.</p>
          <h2 className="text-2xl font-bold mt-8 mb-3">2. How We Use It</h2>
          <p className="text-brand-gray">Your information is used to provide quotes, schedule and perform moves, communicate with you, and improve our services.</p>
          <h2 className="text-2xl font-bold mt-8 mb-3">3. SMS Communications</h2>
          <p className="text-brand-gray">If you opt in, we may send SMS updates about your quote and move. Reply STOP at any time to unsubscribe.</p>
          <h2 className="text-2xl font-bold mt-8 mb-3">4. Information Sharing</h2>
          <p className="text-brand-gray">We do not sell your personal information. We may share with trusted service partners (e.g., long-distance carriers) only as needed to complete your move.</p>
          <h2 className="text-2xl font-bold mt-8 mb-3">5. Your Choices</h2>
          <p className="text-brand-gray">You can request to access, update, or delete your data anytime by emailing zetamoving@gmail.com.</p>
          <h2 className="text-2xl font-bold mt-8 mb-3">6. Contact</h2>
          <p className="text-brand-gray">Questions about privacy? Email zetamoving@gmail.com.</p>
        </div>
      </section>
    </>
  );
}
