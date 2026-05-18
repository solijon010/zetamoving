import { ServicePageTemplate } from "@/components/ServicePageTemplate";

export const metadata = { title: "Local Moving | Los Angeles & Orange County" };

export default function Page() {
  return (
    <ServicePageTemplate
      slug="local-moving"
      title="Local Moving"
      subtitle="Fast, friendly local moves across LA and Orange County."
      intro="Local doesn't mean simple — LA traffic, parking permits, narrow streets, and walk-ups all need a crew that knows the area. Zeta Moving has been navigating Southern California neighborhoods for over a decade."
      features={[
        { title: "Hourly Rate Pricing", desc: "Pay only for the time we work, no surprise fees.", icon: "dollar" },
        { title: "Local Crews", desc: "Drivers who know LA neighborhoods and back routes.", icon: "map" },
        { title: "Same-Day Service", desc: "Last-minute? We often have crews available same day.", icon: "clock" },
        { title: "Quick Booking", desc: "Quote, schedule, and confirm in a single call.", icon: "check" }
      ]}
      bullets={[
        "Moves within 50 miles",
        "All LA neighborhoods covered",
        "Orange County coverage",
        "Studio to 5+ bedroom moves",
        "Apartments and high-rises",
        "Furniture pickup & delivery",
        "Loading & unloading only options",
        "Storage in-and-out moves"
      ]}
    />
  );
}
