"use client";
import { useState } from "react";
import { Icon } from "./Icon";

const reviews = [
  { name: "Jahn World", text: "This company is amazing. Highly recommend for your move. They were very responsive and accommodating from the beginning. Luis, Robert, DJ and Gabriel were professional throughout the entire process." },
  { name: "Phillip Martin", text: "It was a great service and they were very hard workers. We couldn't have gotten all the work done without them. They were a vital instrument in getting this done. One of the best moving experiences." },
  { name: "Sarah Chen", text: "Booked, packed, and moved within a week. Highly recommend Zeta Moving for anyone in the LA area. Crew was friendly and efficient." },
  { name: "Marcus Rivera", text: "Long-distance move went perfectly. Constant communication from the team, on-time delivery, and zero damage. Will absolutely use them again." }
];

export function Testimonials() {
  const [idx, setIdx] = useState(0);
  const visible = [reviews[idx % reviews.length], reviews[(idx + 1) % reviews.length]];
  return (
    <section className="section bg-white">
      <div className="container-x">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="h2">Top-Rated Los Angeles Moving Company</h2>
          <p className="mt-2 eyebrow">Customer Approved</p>
          <p className="mt-4 text-brand-gray">
            We focus on doing moving days right — careful crews, on-time arrivals, and clear communication.
            Customers across the LA area keep coming back and sending their friends, which says more than we ever could.
          </p>
        </div>

        <div className="mt-10 flex items-center justify-center gap-4">
          <button onClick={() => setIdx((idx - 1 + reviews.length) % reviews.length)} aria-label="Previous review" className="w-12 h-12 rounded-full bg-brand-mint hover:bg-brand-orange hover:text-white text-brand-navy flex items-center justify-center transition shrink-0">
            <Icon name="arrow-right" className="w-5 h-5 rotate-180" />
          </button>

          <div className="grid sm:grid-cols-2 gap-5 flex-1 max-w-4xl">
            {visible.map((r, i) => (
              <div key={r.name + i} className="bg-brand-mint rounded-2xl p-6">
                <div className="flex items-start justify-between gap-4">
                  <h4 className="font-bold text-brand-navy">{r.name}</h4>
                  <div className="flex gap-0.5 text-brand-orange">
                    {Array.from({ length: 5 }).map((_, j) => <Icon key={j} name="star" className="w-4 h-4" />)}
                  </div>
                </div>
                <p className="mt-3 text-sm text-brand-gray leading-relaxed line-clamp-4">{r.text}</p>
                <a href="#" className="mt-3 inline-block text-sm text-brand-navy font-semibold hover:text-brand-orange">Read more</a>
              </div>
            ))}
          </div>

          <button onClick={() => setIdx((idx + 1) % reviews.length)} aria-label="Next review" className="w-12 h-12 rounded-full bg-brand-mint hover:bg-brand-orange hover:text-white text-brand-navy flex items-center justify-center transition shrink-0">
            <Icon name="arrow-right" className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
