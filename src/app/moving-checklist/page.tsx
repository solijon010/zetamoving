import { PageHero } from "@/components/PageHero";
import { CtaBanner } from "@/components/CtaBanner";
import { Icon } from "@/components/Icon";

const sections = [
  {
    title: "8 Weeks Before",
    items: ["Start a moving binder or folder","Research and book your moving company","Begin decluttering room by room","Notify your kids' school","Create a moving budget"]
  },
  {
    title: "6 Weeks Before",
    items: ["Take inventory of valuable items","Order packing supplies (boxes, tape, wrap)","Start using up frozen and pantry food","Plan a garage sale or donations","Research utility transfer options"]
  },
  {
    title: "4 Weeks Before",
    items: ["Confirm move date and details with your movers","Submit USPS change of address","Notify employer and update payroll address","Transfer prescriptions and medical records","Begin packing non-essentials"]
  },
  {
    title: "2 Weeks Before",
    items: ["Confirm parking and elevator reservations","Pack room by room","Cancel local memberships (gym, etc.)","Service your vehicle if driving long-distance","Update banks, credit cards, and subscriptions"]
  },
  {
    title: "Week Of",
    items: ["Pack a moving day essentials bag","Defrost the fridge","Empty safe deposit box","Confirm payment method with movers","Charge phone and camera"]
  },
  {
    title: "Moving Day",
    items: ["Be ready before the crew arrives","Do a walk-through with the foreman","Keep valuables and documents with you","Tip the crew if you're happy with the work","Final walkthrough of empty home"]
  }
];

export const metadata = { title: "Moving Checklist | Zeta Moving" };

export default function ChecklistPage() {
  return (
    <>
      <PageHero title="The Ultimate Moving Checklist" subtitle="A week-by-week breakdown to keep your move on track." breadcrumb={[{ label: "Moving Checklist" }]} />
      <section className="section bg-white">
        <div className="container-x grid md:grid-cols-2 gap-6">
          {sections.map((s) => (
            <div key={s.title} className="card">
              <h3 className="font-bold text-xl mb-4 text-brand-navy">{s.title}</h3>
              <ul className="space-y-2">
                {s.items.map((i) => (
                  <li key={i} className="flex items-start gap-2 text-brand-gray">
                    <div className="w-5 h-5 rounded border-2 border-brand-orange shrink-0 mt-0.5 flex items-center justify-center">
                      <Icon name="check" className="w-3 h-3 text-brand-orange" />
                    </div>
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
