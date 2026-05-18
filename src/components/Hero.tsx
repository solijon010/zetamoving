import Link from "next/link";
import Image from "next/image";
import { site } from "@/data/site";
import { Icon } from "./Icon";

export function Hero() {
  return (
    <section className="relative bg-brand-mint pt-28 md:pt-32 pb-0 overflow-hidden">
      <div className="container-x relative grid lg:grid-cols-2 gap-6 lg:gap-10 items-end">
        <div className="relative z-10 pt-6 md:pt-10 pb-6">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-brand-navy leading-[1.25]">
            Zeta Moving – Trusted Los Angeles Moving Company
          </h1>
          <p className="mt-5 text-base md:text-lg text-brand-navy">
            Your Top Choice for Moving Services in Los Angeles &amp; Orange County
          </p>

          <div className="mt-7">
            <Link href="/get-a-free-moving-quote" className="btn-orange-lg">
              Get A Free Quote Now
            </Link>
          </div>

          <div className="mt-7 flex items-center gap-3 flex-wrap">
            <a href="https://twitter.com/ZetaMoving" aria-label="Twitter" className="w-10 h-10 rounded-full border-2 border-brand-green text-brand-green flex items-center justify-center hover:bg-brand-green hover:text-white transition"><Icon name="twitter" className="w-4 h-4" /></a>
            <a href={site.socials.instagram} aria-label="Instagram" className="w-10 h-10 rounded-full border-2 border-brand-green text-brand-green flex items-center justify-center hover:bg-brand-green hover:text-white transition"><Icon name="instagram" className="w-4 h-4" /></a>
            <a href={site.socials.tiktok} aria-label="TikTok" className="w-10 h-10 rounded-full border-2 border-brand-green text-brand-green flex items-center justify-center hover:bg-brand-green hover:text-white transition"><Icon name="tiktok" className="w-4 h-4" /></a>
            <a href={site.socials.youtube} aria-label="YouTube" className="w-10 h-10 rounded-full border-2 border-brand-green text-brand-green flex items-center justify-center hover:bg-brand-green hover:text-white transition"><Icon name="youtube" className="w-4 h-4" /></a>
            <a href={`mailto:${site.email}`} aria-label="Email" className="w-10 h-10 rounded-full border-2 border-brand-green text-brand-green flex items-center justify-center hover:bg-brand-green hover:text-white transition"><Icon name="mail" className="w-4 h-4" /></a>
            <a href={site.socials.facebook} aria-label="Facebook" className="w-10 h-10 rounded-full border-2 border-brand-green text-brand-green flex items-center justify-center hover:bg-brand-green hover:text-white transition"><Icon name="facebook" className="w-4 h-4" /></a>
            <a href={site.socials.pinterest} aria-label="Pinterest" className="w-10 h-10 rounded-full border-2 border-brand-green text-brand-green flex items-center justify-center hover:bg-brand-green hover:text-white transition"><Icon name="pinterest" className="w-4 h-4" /></a>
          </div>

          <div className="mt-6 space-y-3 text-brand-gray max-w-xl leading-relaxed text-[15px]">
            <p>Zeta Moving delivers a calm, well-organized moving experience for customers across the Los Angeles area.</p>
            <p>Whether the job is across the block or across the country, our crews bring the same focus, care, and on-time professionalism.</p>
            <p>Choose us to make your next move feel simple — backed by a team that takes pride in doing the work right.</p>
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end self-end">
          <Image src="/images/1.png" alt="Zeta Moving professional mover" width={600} height={700} priority unoptimized className="w-full max-w-sm md:max-w-md lg:max-w-xl h-auto" />
        </div>
      </div>
    </section>
  );
}
