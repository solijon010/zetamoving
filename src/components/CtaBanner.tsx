import Link from "next/link";
import { Icon } from "./Icon";

export function CtaBanner() {
  return (
    <section className="py-12 md:py-16 bg-brand-orange">
      <div className="container-x flex flex-col md:flex-row items-center justify-between gap-6 text-white">
        <div>
          <h3 className="text-2xl md:text-3xl font-bold">Ready to make your move?</h3>
          <p className="mt-1 text-white/90">Get a free, no-obligation quote in minutes.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/get-a-free-moving-quote" className="btn bg-white text-brand-orange hover:bg-brand-navy hover:text-white">
            Get Free Quote
          </Link>
          <a href="tel:+18445840700" className="btn border-2 border-white text-white hover:bg-white hover:text-brand-orange">
            <Icon name="phone" className="w-4 h-4 mr-2" /> 1-(844)-584-0700
          </a>
        </div>
      </div>
    </section>
  );
}
