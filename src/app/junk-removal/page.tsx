import { ServicePageTemplate } from "@/components/ServicePageTemplate";

export const metadata = { title: "Junk Removal | Zeta Moving" };

export default function Page() {
  return (
    <ServicePageTemplate
      slug="junk-removal"
      title="Junk Removal"
      subtitle="Same-day removal of furniture, appliances, and unwanted items."
      intro="Got stuff to get rid of before or after your move? Our junk removal crew clears out furniture, appliances, e-waste, and construction debris. We sort for donation and recycling whenever possible."
      features={[
        { title: "Furniture Removal", desc: "Couches, mattresses, dressers — any size.", icon: "trash" },
        { title: "Appliance Hauling", desc: "Fridges, washers, dryers responsibly recycled.", icon: "trash" },
        { title: "Estate Cleanouts", desc: "Full property cleanouts handled with care.", icon: "home" },
        { title: "Eco Disposal", desc: "We sort for donation and recycling first.", icon: "check" }
      ]}
      bullets={[
        "Single item to full house",
        "Garage and attic cleanouts",
        "Office furniture removal",
        "Appliance disposal",
        "E-waste recycling",
        "Construction debris",
        "Same-day service",
        "Upfront pricing"
      ]}
    />
  );
}
