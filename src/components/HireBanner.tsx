import Link from "next/link";
import Image from "next/image";

export function HireBanner() {
  return (
    <section className="py-8 bg-white">
      <div className="container-x">
        <div className="bg-brand-navy rounded-2xl px-6 md:px-10 py-6 md:py-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="hidden md:block shrink-0">
            <Image src="/images/man.svg" alt="" width={180} height={150} unoptimized className="w-44 h-auto -mt-12" />
          </div>
          <div className="text-center md:text-left text-white flex-1">
            <h3 className="text-xl md:text-2xl font-bold">Hire the Best Los Angeles Movers for Your Next Move</h3>
            <p className="italic text-white/80 mt-1 text-sm">Zeta Moving – Your Trusted Moving Company in Los Angeles</p>
          </div>
          <Link href="/get-a-free-moving-quote" className="btn-orange-lg shrink-0">Book a Move</Link>
        </div>
      </div>
    </section>
  );
}
