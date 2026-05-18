"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { mainNav } from "@/data/site";
import { Icon } from "./Icon";

export function Header() {
  const [open, setOpen] = useState(false);
  const [openDrop, setOpenDrop] = useState<string | null>(null);

  return (
    <header className="absolute top-0 left-0 right-0 z-50 pt-6">
      <div className="container-x">
        <div className="bg-white rounded-2xl shadow-pill px-4 md:px-6 py-3 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center shrink-0">
            <Image src="/images/logo-zetamoving.svg" alt="Zeta Moving" width={140} height={48} priority unoptimized className="h-10 md:h-12 w-auto" />
          </Link>

          <nav className="hidden lg:flex items-center gap-1 flex-1 justify-center">
            {mainNav.map((item) => (
              <div key={item.label} className="relative group">
                <Link
                  href={item.href}
                  className="px-3 py-2 text-[15px] font-medium text-brand-navy hover:text-brand-orange transition flex items-center gap-1"
                >
                  {item.label}
                  {item.children && <Icon name="chevron" className="w-4 h-4 text-brand-orange" />}
                </Link>
                {item.children && (
                  <div className="absolute left-0 top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 min-w-60">
                    <div className="bg-white rounded-xl shadow-pill py-2 border border-gray-100">
                      {item.children.map((c) => (
                        <Link key={c.href} href={c.href} className="block px-4 py-2 text-sm text-brand-navy hover:bg-brand-mint hover:text-brand-orange transition">
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <Link href="/get-a-free-moving-quote" className="hidden lg:inline-flex items-center justify-center font-semibold rounded-xl border-2 border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white transition px-5 py-2.5 text-sm">
              Book Your Move
            </Link>
            <button onClick={() => setOpen(!open)} className="lg:hidden p-2 text-brand-navy" aria-label="Toggle menu">
              <Icon name={open ? "close" : "menu"} className="w-6 h-6" />
            </button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden mt-2 bg-white rounded-2xl shadow-pill p-4 space-y-1">
            {mainNav.map((item) => (
              <div key={item.label}>
                {item.children ? (
                  <>
                    <button
                      onClick={() => setOpenDrop(openDrop === item.label ? null : item.label)}
                      className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-brand-navy"
                    >
                      {item.label}
                      <Icon name="chevron" className={`w-4 h-4 text-brand-orange transition ${openDrop === item.label ? "rotate-180" : ""}`} />
                    </button>
                    {openDrop === item.label && (
                      <div className="pl-4 space-y-1 pb-2">
                        {item.children.map((c) => (
                          <Link key={c.href} href={c.href} onClick={() => setOpen(false)} className="block px-3 py-2 text-sm text-brand-gray hover:text-brand-orange">
                            {c.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link href={item.href} onClick={() => setOpen(false)} className="block px-3 py-2 text-sm font-medium text-brand-navy hover:text-brand-orange">
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
            <Link href="/get-a-free-moving-quote" onClick={() => setOpen(false)} className="btn-orange w-full mt-3">
              Book Your Move
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
