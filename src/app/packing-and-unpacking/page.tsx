import { ServicePageTemplate } from "@/components/ServicePageTemplate";

export const metadata = { title: "Packing & Unpacking Services | Zeta Moving" };

export default function Page() {
  return (
    <ServicePageTemplate
      slug="packing-and-unpacking"
      title="Packing & Unpacking"
      subtitle="Professional packing with premium materials — full-service or partial."
      intro="Save days of work with full-service packing. Our packers bring all the boxes, wrap, and tape, and label every carton by room. Unpacking service also available so you can settle in fast."
      features={[
        { title: "Full-Service Packing", desc: "Every item in your home professionally packed.", icon: "box" },
        { title: "Partial Packing", desc: "Kitchens, art, and fragiles only — your choice.", icon: "check" },
        { title: "Premium Materials", desc: "Dish packs, wardrobe boxes, custom crating.", icon: "shield" },
        { title: "Unpacking Service", desc: "Boxes opened, contents placed, debris hauled.", icon: "home" }
      ]}
      bullets={[
        "Full-house packing",
        "Kitchen-only packing",
        "Art and antique crating",
        "Wardrobe box rentals",
        "Mattress bags & TV boxes",
        "Color-coded room labels",
        "Same-day packing available",
        "Unpacking & debris removal"
      ]}
    />
  );
}
