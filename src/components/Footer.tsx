import Link from "next/link";
import Image from "next/image";
import { site } from "@/data/site";
import { Icon } from "./Icon";

const cols = [
  {
    title: "Home",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Moving Blog", href: "/moving-blog" },
      { label: "Our Gallery", href: "/galleries" }
    ]
  },
  {
    title: "Services",
    links: [
      { label: "Residential Moving", href: "/residential-moving" },
      { label: "Commercial Moving", href: "/commercial-moving" },
      { label: "Local Moving", href: "/local-moving" },
      { label: "Long Distance Moving", href: "/long-distance-moving" },
      { label: "Piano Moving", href: "/piano-moving" },
      { label: "Packing & Unpacking", href: "/packing-and-unpacking" },
      { label: "Junk Removal", href: "/junk-removal" }
    ]
  },
  {
    title: "Questions",
    links: [
      { label: "Why Us", href: "/why-us" },
      { label: "Moving Claims & Complaints", href: "/claims-and-complaints" },
      { label: "FAQs", href: "/faqs" },
      { label: "Reviews", href: "/reviews" }
    ]
  },
  {
    title: "Useful Links",
    links: [
      { label: "Moving Guide", href: "/moving-checklist" },
      { label: "Valuation Coverage", href: "/valuation-coverage" },
      { label: "Locations we cover", href: "/los-angeles-movers" },
      { label: "Contact Us", href: "/contact-us" }
    ]
  }
];

export function Footer() {
  return (
    <footer className="bg-brand-navy text-white pt-16 pb-6 mt-auto">
      <div className="container-x">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <Image src="/images/logo-white.svg" alt="Zeta Moving" width={160} height={50} unoptimized className="h-12 w-auto" />
            </Link>
            <p className="text-sm text-white/70 leading-relaxed mb-4">
              Top-rated Los Angeles moving company offering local, long-distance,
              residential and commercial moving services across Southern California.
            </p>
            <div className="space-y-2 text-sm">
              <a href={`tel:${site.phoneRaw}`} className="flex items-center gap-2 hover:text-brand-orange transition">
                <Icon name="phone" className="w-4 h-4" /> {site.phone}
              </a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-brand-orange transition">
                <Icon name="mail" className="w-4 h-4" /> {site.email}
              </a>
            </div>
            <div className="flex items-center gap-2 mt-5 flex-wrap">
              <a href={site.socials.facebook} aria-label="Facebook" className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-orange flex items-center justify-center transition"><Icon name="facebook" className="w-4 h-4" /></a>
              <a href={site.socials.instagram} aria-label="Instagram" className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-orange flex items-center justify-center transition"><Icon name="instagram" className="w-4 h-4" /></a>
              <a href={site.socials.youtube} aria-label="YouTube" className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-orange flex items-center justify-center transition"><Icon name="youtube" className="w-4 h-4" /></a>
              <a href={site.socials.tiktok} aria-label="TikTok" className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-orange flex items-center justify-center transition"><Icon name="tiktok" className="w-4 h-4" /></a>
              <a href={site.socials.twitter} aria-label="Twitter" className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-orange flex items-center justify-center transition"><Icon name="twitter" className="w-4 h-4" /></a>
              <a href={site.socials.pinterest} aria-label="Pinterest" className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-orange flex items-center justify-center transition"><Icon name="pinterest" className="w-4 h-4" /></a>
            </div>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="font-semibold mb-4 text-white">{col.title}</h4>
              <ul className="space-y-2 text-sm">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-white/70 hover:text-brand-orange transition">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-white/60">
          <div>© {new Date().getFullYear()} Zeta Moving, LLC. All rights reserved. {site.dot} · {site.sos}</div>
          <div className="flex gap-4">
            <Link href="/terms-conditions" className="hover:text-brand-orange transition">Terms & Conditions</Link>
            <Link href="/privacy-policy" className="hover:text-brand-orange transition">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
