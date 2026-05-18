import { ServicePageTemplate } from "@/components/ServicePageTemplate";

export const metadata = { title: "Piano Moving | Zeta Moving Los Angeles" };

export default function Page() {
  return (
    <ServicePageTemplate
      slug="piano-moving"
      title="Piano Moving"
      subtitle="Specialty piano transport — uprights, grands, and antiques."
      intro="A piano isn't furniture — it's a precision instrument that demands the right equipment, training, and care. Our piano specialists use piano boards, skids, and proper padding to move every type safely."
      features={[
        { title: "Upright Pianos", desc: "Spinet, console, and full-size uprights.", icon: "piano" },
        { title: "Grand Pianos", desc: "Baby, parlor, and concert grands disassembled and crated.", icon: "piano" },
        { title: "Stairs & Tight Spaces", desc: "Crews trained for staircases and narrow doorways.", icon: "shield" },
        { title: "Long Distance Pianos", desc: "Climate-controlled options for cross-country.", icon: "truck" }
      ]}
      bullets={[
        "Upright piano moves",
        "Baby grand & concert grand moves",
        "Player piano moves",
        "Organ & keyboard moves",
        "Stair carries with safety gear",
        "Crating for long-distance",
        "Climate-controlled transport",
        "Tuning referrals on request"
      ]}
    />
  );
}
