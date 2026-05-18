import Image from "next/image";
import Link from "next/link";

const steps = [
  {
    img: "/images/1-1.svg",
    title: "What Type of Move Do You Need?",
    desc: "Local, long-distance, or something specialized — tell us what you need. Fill out the quick online form or chat with our team, and we'll match you with the right crew for the job.",
    reverse: false
  },
  {
    img: "/images/2-1.svg",
    title: "Straight to the Point – Fast & Efficient Moving Services",
    desc: "On move day, your crew shows up on time, walks you through the paperwork, and gets to work. No wasted minutes, no surprise fees — just an efficient move that respects your schedule.",
    reverse: true
  },
  {
    img: "/images/3-1.svg",
    title: "Relocation the Zeta Way – Hassle-Free Moving",
    desc: "Booking is quick. Coverage plans are flexible. Your moving specialist will walk you through every option, so you choose what fits — and your move stays painless from start to finish.",
    reverse: false
  }
];

export function Process() {
  return (
    <section className="section bg-white">
      <div className="container-x">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="h2">Easy &amp; Painless Moving in Los Angeles</h2>
          <p className="mt-2 eyebrow">Effortless Moving Reservations with Zeta Moving</p>
          <p className="mt-4 text-brand-gray">
            Booking with us takes minutes. From the first call to the last box, we keep things honest, simple, and respectful of your time — so the whole move stays as low-stress as possible.
          </p>
        </div>

        <div className="mt-14 space-y-16">
          {steps.map((s, i) => (
            <div key={i} className={`grid lg:grid-cols-2 gap-10 items-center ${s.reverse ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <div className="flex justify-center">
                <Image src={s.img} alt={s.title} width={400} height={400} className="w-full max-w-sm h-auto" />
              </div>
              <div className={s.reverse ? "lg:pr-10" : "lg:pl-10"}>
                <h3 className="text-2xl md:text-3xl font-bold text-brand-navy leading-snug">{s.title}</h3>
                <p className="mt-3 text-brand-gray leading-relaxed">{s.desc}</p>
                <Link href="/get-a-free-moving-quote" className="btn-orange mt-5">Get A Quote Now</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
