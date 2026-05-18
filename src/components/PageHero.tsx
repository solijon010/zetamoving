import Link from "next/link";
import { Icon } from "./Icon";

export function PageHero({ title, subtitle, breadcrumb }: { title: string; subtitle?: string; breadcrumb?: { label: string; href?: string }[] }) {
  return (
    <section className="relative bg-brand-mint pt-32 md:pt-36 pb-16 md:pb-20 overflow-hidden">
      <div className="container-x relative text-center">
        {breadcrumb && (
          <nav className="flex items-center justify-center gap-2 text-sm text-brand-navy/70 mb-4">
            <Link href="/" className="hover:text-brand-orange">Home</Link>
            {breadcrumb.map((b, i) => (
              <span key={i} className="flex items-center gap-2">
                <Icon name="chevron" className="w-3 h-3 -rotate-90" />
                {b.href ? <Link href={b.href} className="hover:text-brand-orange">{b.label}</Link> : <span className="text-brand-navy font-semibold">{b.label}</span>}
              </span>
            ))}
          </nav>
        )}
        <h1 className="h1">{title}</h1>
        {subtitle && <p className="mt-4 text-lg text-brand-gray max-w-2xl mx-auto">{subtitle}</p>}
      </div>
    </section>
  );
}
