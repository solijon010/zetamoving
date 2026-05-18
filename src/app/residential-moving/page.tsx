import { ServicePageTemplate } from "@/components/ServicePageTemplate";

export const metadata = { title: "Residential Moving | Zeta Moving Los Angeles" };

export default function Page() {
  return (
    <ServicePageTemplate
      slug="residential-moving"
      title="Residential Moving"
      subtitle="Apartments, condos, houses — handled with care from doorstep to doorstep."
      intro="Whether you're moving into your first studio or relocating a five-bedroom family home, our residential crews handle every step. We arrive on time, treat your belongings like our own, and finish the job clean."
      features={[
        { title: "Furniture Wrapping", desc: "Pads, shrink wrap, and corner protection for every piece.", icon: "box" },
        { title: "Disassembly & Reassembly", desc: "Beds, tables, and large items broken down and rebuilt.", icon: "home" },
        { title: "Heavy Item Handling", desc: "Safes, pianos, treadmills, and oversized furniture done right.", icon: "shield" },
        { title: "Floor & Wall Protection", desc: "Runners and door jambs protected on both ends.", icon: "check" }
      ]}
      bullets={[
        "Studio to 5+ bedroom homes",
        "Apartments, condos, townhomes",
        "Single-family houses",
        "High-rise buildings with COI",
        "Same-day and short-notice moves",
        "Weekend and evening availability",
        "Flat-rate or hourly pricing",
        "Full valuation coverage available"
      ]}
    />
  );
}
