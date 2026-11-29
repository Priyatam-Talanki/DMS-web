"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { BUSINESS_INFO, type Locale } from "@/data/business";
import { TRANSLATIONS } from "@/data/translations";

/**
 * Instant-Response PC Portfolio Navbar:
 * - Exact trailing-slash hrefs (eliminating 308 redirect hops)
 * - Eager route prefetching on idle + hover
 * - Snappy 150ms pill feedback
 */
export default function SiteHeader({ lang }: { lang: Locale }) {
  const t = TRANSLATIONS[lang];
  const pathname = usePathname() || `/${lang}/`;
  const router = useRouter();

  const navLinks = [
    { href: `/${lang}/`, label: "Index", exact: true },
    { href: `/${lang}/products/`, label: "Collection", exact: false },
    { href: `/${lang}/about/`, label: "Legacy", exact: false },
    { href: `/${lang}/enquiry/`, label: t.navEnquiry, exact: false }
  ];

  useEffect(() => {
    document.documentElement.lang = lang;
    // Prefetch all 4 main routes as soon as the main thread is idle
    const timer = setTimeout(() => {
      router.prefetch(`/${lang}/`);
      router.prefetch(`/${lang}/products/`);
      router.prefetch(`/${lang}/about/`);
      router.prefetch(`/${lang}/enquiry/`);
    }, 350);
    return () => clearTimeout(timer);
  }, [lang, router]);

  const isActive = (href: string, exact: boolean) => {
    const cleanPath = pathname.replace(/\/+$/, "") || "/";
    const cleanHref = href.replace(/\/+$/, "") || "/";
    if (exact) return cleanPath === cleanHref;
    return cleanPath === cleanHref || cleanPath.startsWith(`${cleanHref}/`);
  };

  return (
    <header className="fixed top-6 inset-x-0 z-40 pointer-events-none px-12">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between">
        {/* Left Studio Signature */}
        <Link
          href={`/${lang}/`}
          prefetch={true}
          className="pointer-events-auto h-12 px-5 rounded-full bg-[#0D111A]/90 backdrop-blur-md border border-white/12 shadow-[0_10px_30px_rgba(0,0,0,0.35)] inline-flex items-center gap-3 hover:border-white/25 transition-colors duration-150"
        >
          <span className="w-2 h-2 rounded-full bg-accent-500" />
          <span className="font-heading font-extrabold text-sm tracking-tight text-white">
            {BUSINESS_INFO.shortName}
          </span>
          <span className="text-xs text-slate-600">/</span>
          <span className="font-mono text-[11px] tracking-widest text-slate-400">
            {BUSINESS_INFO.establishedYear}
          </span>
        </Link>

        {/* Center Minimal Portfolio Navigation */}
        <nav
          aria-label="Main navigation"
          className="pointer-events-auto h-12 p-1.5 rounded-full bg-[#0D111A]/90 backdrop-blur-md border border-white/12 shadow-[0_10px_30px_rgba(0,0,0,0.35)] flex items-center gap-1"
        >
          {navLinks.map((link) => {
            const active = isActive(link.href, link.exact);
            return (
              <Link
                key={link.href}
                href={link.href}
                prefetch={true}
                onMouseEnter={() => router.prefetch(link.href)}
                className={`h-9 px-5 rounded-full text-xs font-extrabold tracking-wide inline-flex items-center transition-colors duration-150 ${
                  active
                    ? "bg-white text-neutral-950 shadow-xs"
                    : "text-slate-300 hover:text-white hover:bg-white/[0.08]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Location Coordinates & Direct Connect */}
        <div className="pointer-events-auto flex items-center gap-2.5">
          <div className="hidden xl:inline-flex h-12 px-4 rounded-full bg-[#0D111A]/90 backdrop-blur-md border border-white/10 items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-slate-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>{BUSINESS_INFO.city}, IN</span>
          </div>

          <a
            href={`https://wa.me/${BUSINESS_INFO.phones.whatsappPrimary}`}
            target="_blank"
            rel="noopener noreferrer"
            className="h-12 px-5 rounded-full bg-white hover:bg-accent-500 text-neutral-950 hover:text-white text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.3)] transition-colors duration-150"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
}
