import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { CtaBanner } from "@/components/CtaBanner";

const posts = [
  { slug: "moving-day-checklist", title: "The Ultimate Moving Day Checklist", excerpt: "Everything to do the week before, day of, and after your move.", date: "Apr 12, 2026", tag: "Tips" },
  { slug: "long-distance-moving-guide", title: "Long Distance Moving: A Complete Guide", excerpt: "Planning a cross-state move? Here's what to budget, pack, and book.", date: "Apr 02, 2026", tag: "Long Distance" },
  { slug: "packing-fragile-items", title: "How to Pack Fragile Items Like a Pro", excerpt: "From dishes to art — keep everything in one piece.", date: "Mar 25, 2026", tag: "Packing" },
  { slug: "moving-with-pets", title: "Moving with Pets: Stress-Free Tips", excerpt: "Help your dog or cat settle into the new place faster.", date: "Mar 18, 2026", tag: "Family" },
  { slug: "best-time-to-move-la", title: "Best Time to Move in Los Angeles", excerpt: "Why mid-month, mid-week is usually the smart pick.", date: "Mar 10, 2026", tag: "LA Local" },
  { slug: "moving-cost-breakdown", title: "How Much Does a Move Really Cost?", excerpt: "What goes into a quote and where to save money.", date: "Mar 03, 2026", tag: "Pricing" }
];

export const metadata = { title: "Moving Blog | Zeta Moving" };

export default function BlogPage() {
  return (
    <>
      <PageHero title="Moving Blog" subtitle="Tips, guides, and insights from real Los Angeles movers." breadcrumb={[{ label: "Blog" }]} />
      <section className="section bg-brand-grayLight">
        <div className="container-x grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((p) => (
            <article key={p.slug} className="card flex flex-col">
              <div className="aspect-video bg-gradient-to-br from-brand-orange to-brand-orangeDark rounded-xl mb-4" />
              <span className="text-xs font-semibold text-brand-orange uppercase tracking-wider">{p.tag}</span>
              <h3 className="font-bold text-lg mt-2">{p.title}</h3>
              <p className="text-sm text-brand-gray mt-2 flex-1">{p.excerpt}</p>
              <div className="flex items-center justify-between mt-4 text-sm">
                <span className="text-brand-gray">{p.date}</span>
                <Link href={`/moving-blog/${p.slug}`} className="text-brand-orange font-semibold">Read more →</Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
