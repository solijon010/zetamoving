import { PageHero } from "@/components/PageHero";
import { CtaBanner } from "@/components/CtaBanner";
import { WhyUs } from "@/components/WhyUs";
import { Testimonials } from "@/components/Testimonials";
import { Process } from "@/components/Process";

export const metadata = { title: "Why Choose Us | Zeta Moving" };

export default function WhyUsPage() {
  return (
    <>
      <PageHero title="Why Choose Zeta Moving" subtitle="Licensed, insured, and trusted by thousands of LA families and businesses." breadcrumb={[{ label: "Why Us" }]} />
      <WhyUs />
      <Process />
      <Testimonials />
      <CtaBanner />
    </>
  );
}
