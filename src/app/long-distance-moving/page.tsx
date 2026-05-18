import { ServicePageTemplate } from "@/components/ServicePageTemplate";

export const metadata = { title: "Long Distance Moving | Zeta Moving" };

export default function Page() {
  return (
    <ServicePageTemplate
      slug="long-distance-moving"
      title="Long Distance Moving"
      subtitle="Cross-state and cross-country moves with dedicated crews and full tracking."
      intro="Moving across state lines needs more than a truck — it needs planning, licensing, and a crew you can reach. Zeta Moving is fully DOT-licensed for interstate moves, with transparent pricing and end-to-end communication."
      features={[
        { title: "Dedicated Truck", desc: "Your items only — no shared loads, no transfers.", icon: "truck" },
        { title: "Real-Time Tracking", desc: "Know where your shipment is at every step.", icon: "map" },
        { title: "Guaranteed Delivery", desc: "Locked-in delivery windows you can plan around.", icon: "clock" },
        { title: "Full Valuation", desc: "Coverage options to protect your full move value.", icon: "shield" }
      ]}
      bullets={[
        "Coast-to-coast service",
        "DOT licensed and insured",
        "Dedicated truck options",
        "Packing & unpacking add-ons",
        "Vehicle transport coordination",
        "Storage in-transit available",
        "Binding flat-rate quotes",
        "Senior and military discounts"
      ]}
    />
  );
}
