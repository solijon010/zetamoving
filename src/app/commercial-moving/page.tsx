import { ServicePageTemplate } from "@/components/ServicePageTemplate";

export const metadata = { title: "Commercial Moving | Zeta Moving" };

export default function Page() {
  return (
    <ServicePageTemplate
      slug="commercial-moving"
      title="Commercial Moving"
      subtitle="Office, retail, and warehouse relocations with minimal downtime."
      intro="Time is money — our commercial moving crews work after hours and weekends to keep your business running. From cubicle disassembly to server room moves, we coordinate every detail with your facilities team."
      features={[
        { title: "After-Hours Moves", desc: "Evening and weekend scheduling to avoid downtime.", icon: "clock" },
        { title: "Office Equipment", desc: "Workstations, IT gear, and conference room furniture.", icon: "building" },
        { title: "Project Management", desc: "Single point of contact from planning to last box.", icon: "users" },
        { title: "Certificate of Insurance", desc: "COI provided for any building requirement.", icon: "shield" }
      ]}
      bullets={[
        "Small offices to enterprise floors",
        "Retail store relocations",
        "Warehouse and inventory moves",
        "Medical and dental practices",
        "Law firms and financial offices",
        "Restaurant equipment moves",
        "Server room coordination",
        "Custom move planning"
      ]}
    />
  );
}
