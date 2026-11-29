import React from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { BUSINESS_INFO, type Locale } from "@/data/business";
import { TRANSLATIONS } from "@/data/translations";

export default function SiteFooter({ lang }: { lang: Locale }) {
  const t = TRANSLATIONS[lang];

  return (
    <footer className="bg-[#070B12] text-slate-400 border-t border-white/10">
      <div className="max-w-[1380px] mx-auto px-10 py-20">
        <div className="flex items-start justify-between gap-12 pb-16 border-b border-white/10">
          <div className="space-y-3 max-w-md">
            <p className="font-heading font-extrabold text-2xl text-white tracking-tight">
              {t.brandName}
            </p>
            <p className="text-sm text-slate-400 leading-relaxed">
              {BUSINESS_INFO.tagline} Authorised TVS Stockist in {BUSINESS_INFO.city},{" "}
              {BUSINESS_INFO.state}.
            </p>
          </div>

          <div className="flex items-start gap-16 text-sm">
            <div className="space-y-2.5">
              <p className="text-xs font-extrabold uppercase tracking-widest text-slate-500">
                Explore
              </p>
              <ul className="space-y-2 font-semibold text-slate-300">
                <li>
                  <Link href={`/${lang}/`} className="hover:text-white transition-colors">
                    {t.navHome}
                  </Link>
                </li>
                <li>
                  <Link href={`/${lang}/products/`} className="hover:text-white transition-colors">
                    {t.navProducts}
                  </Link>
                </li>
                <li>
                  <Link href={`/${lang}/about/`} className="hover:text-white transition-colors">
                    {t.navAbout}
                  </Link>
                </li>
                <li>
                  <Link href={`/${lang}/enquiry/`} className="hover:text-white transition-colors">
                    {t.navEnquiry}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-extrabold uppercase tracking-widest text-slate-500">
                Direct Line
              </p>
              <div className="space-y-1.5 font-semibold text-white">
                <a href={`tel:+91${BUSINESS_INFO.phones.primary}`} className="block hover:text-accent-400">
                  +91 {BUSINESS_INFO.phones.primary}
                </a>
                <a href={`tel:+91${BUSINESS_INFO.phones.secondary}`} className="block hover:text-accent-400">
                  +91 {BUSINESS_INFO.phones.secondary}
                </a>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="block text-slate-400 hover:text-white font-normal"
                >
                  {BUSINESS_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex items-center justify-between text-xs text-slate-500">
          <p>{t.footerCopyright}</p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white font-semibold transition-colors"
          >
            <span>{t.scrollToTop}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
